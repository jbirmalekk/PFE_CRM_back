const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');
const ApiError = require('../utils/apiError');
const Client = require('../models/clientModel');
const Responsable = require('../models/responsableModel')
const Contact = require('../models/contactModel')

exports.createClient = asyncHandler(async (req, res) => {
  try {
    const data = req.body.data;
    const clientData = data.client;
    const responsablesData = data.responsable;

    // Create client
    const client = new Client(clientData);
    await client.save();

    const responsables = [];

    // Create responsables and their contacts
    for (const responsableData of responsablesData) {
      const contactsData = responsableData.contacts;

      // Set client ID for each responsable
      responsableData.client = client._id;
      const responsable = new Responsable(responsableData);
      await responsable.save();

      const contactIds = [];

      for (const contactDatum of contactsData) {
        // Set responsable ID for each contact
        contactDatum.responsables = [responsable._id];
        const contact = new Contact(contactDatum);
        await contact.save();
        contactIds.push(contact._id);
      }

      responsable.contacts = contactIds;
      await responsable.save();

      responsables.push(responsable);
    }

    // Update client with the IDs of responsables
    client.responsables = responsables.map(r => r._id);
    await client.save();

    res.status(201).json({
      message: 'Client and responsables created successfully',
      data: client,
    });
  } catch (error) {
    console.error('Error creating client:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



exports.getAllClientsWithDetails = asyncHandler(async (req, res) => {
  try {
    // Récupérer tous les clients
    const clients = await Client.find();

    // Pour chaque client, récupérer les responsables et leurs contacts
    const clientsWithDetails = await Promise.all(clients.map(async (client) => {
      // Récupérer les responsables du client
      const responsables = await Responsable.find({ client: client._id });

      // Récupérer les contacts pour chaque responsable
      const responsablesWithContacts = await Promise.all(responsables.map(async (responsable) => {
        const contacts = await Contact.find({ responsables: responsable._id });
        return {
          ...responsable.toObject(),
          contacts,
        };
      }));

      return {
        client: client.toObject(),
        responsables: responsablesWithContacts,
      };
    }));

    res.status(200).json({
      message: 'Clients retrieved successfully',
      data: clientsWithDetails,
    });
  } catch (error) {
    console.error('Error retrieving clients:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


exports.getAllClients = asyncHandler(async (req, res) => {
  try {
      const clients = await Client.find().populate('crm');
  
      if (!clients) {
        return res.status(404).json({ message: 'Client not found' });
      }
  
      res.status(200).json({ data: clients });
  } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
  }

});

exports.getClientById = asyncHandler(async (req, res, next) => {
  try {
    const clientId = req.params.id;

    // Vérifier si l'ID du client est valide
    if (!mongoose.Types.ObjectId.isValid(clientId)) {
      return res.status(400).json({ error: 'Invalid client ID' });
    }

    // Trouver le client par son ID
    const client = await Client.findById(clientId);

    // Vérifier si le client a été trouvé
    if (!client) {
      return res.status(404).json({ error: 'Client not found' });
    }

    // Récupérer les responsables du client
    const responsables = await Responsable.find({ client: client._id });

    // Récupérer les contacts pour chaque responsable
    const responsablesWithContacts = await Promise.all(responsables.map(async (responsable) => {
      const contacts = await Contact.find({ responsables: responsable._id });
      return {
        ...responsable.toObject(),
        contacts,
      };
    }));

    // Préparer la réponse avec les détails du client, des responsables et des contacts
    const clientWithDetails = {
      client: client.toObject(),
      responsables: responsablesWithContacts,
    };

    res.status(200).json({
      message: 'Client retrieved successfully',
      data: clientWithDetails,
    });
  } catch (error) {
    console.error('Error retrieving client:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


exports.updateClient = asyncHandler(async (req, res) => {
  try {
    const clientId = req.params.id;

    // Vérifier si l'ID du client est valide
    if (!mongoose.Types.ObjectId.isValid(clientId)) {
      return res.status(400).json({ error: 'Invalid client ID' });
    }

    // Vérifier si les données nécessaires sont présentes dans la requête
    if (!req.body || !req.body.data || !req.body.data.client) {
      return res.status(400).json({ error: 'Client data is missing' });
    }

    // Extraire les données mises à jour du client à partir du corps de la requête
    const updateClientData = req.body.data.client;

    // Mettre à jour les informations du client
    const updatedClient = await Client.findByIdAndUpdate(clientId, updateClientData, { new: true });

    // Vérifier si le client a été trouvé et mis à jour
    if (!updatedClient) {
      return res.status(404).json({ error: 'Client not found or not modified' });
    }

    // Vérifier si les données des responsables sont présentes
    if (!req.body.data.responsable || !Array.isArray(req.body.data.responsable)) {
      return res.status(400).json({ error: 'Responsable data is missing or invalid' });
    }

    // Mettre à jour les informations des responsables
    const responsablesToUpdate = req.body.data.responsable;
    for (const responsableData of responsablesToUpdate) {
      const responsableId = responsableData._id;

      // Vérifier si l'ID du responsable est valide
      if (responsableId && mongoose.Types.ObjectId.isValid(responsableId)) {
        // Extraire les données mises à jour du responsable
        const updateResponsableData = {
          nom: responsableData.nom,
          prenom: responsableData.prenom,
          fonction: responsableData.fonction,
        };

        // Mettre à jour les informations du responsable
        let updatedResponsable = await Responsable.findByIdAndUpdate(responsableId, updateResponsableData, { new: true });

        // Vérifier si le responsable a été trouvé et mis à jour
        if (!updatedResponsable) {
          return res.status(404).json({ error: `Responsable with ID ${responsableId} not found or not modified` });
        }

        // Initialiser la liste de contacts si elle n'existe pas
        if (!updatedResponsable.contacts) {
          updatedResponsable.contacts = [];
        }

        // Vérifier si les données des contacts sont présentes
        if (!responsableData.contacts || !Array.isArray(responsableData.contacts)) {
          return res.status(400).json({ error: 'Contact data is missing or invalid' });
        }

        // Mettre à jour les informations des contacts pour ce responsable
        const contactsToUpdate = responsableData.contacts;
        for (const contactData of contactsToUpdate) {
          const contactId = contactData._id;

          // Vérifier si l'ID du contact est valide
          if (contactId && mongoose.Types.ObjectId.isValid(contactId)) {
            // Extraire les données mises à jour du contact
            const updateContactData = {
              type: contactData.type,
              contact: contactData.contact,
            };

            // Mettre à jour les informations du contact
            const updatedContact = await Contact.findByIdAndUpdate(contactId, updateContactData, { new: true });

            // Vérifier si le contact a été trouvé et mis à jour
            if (!updatedContact) {
              return res.status(404).json({ error: `Contact with ID ${contactId} not found or not modified` });
            }
          } else {
            // Si l'ID du contact n'est pas fourni, créer un nouveau contact
            const newContact = new Contact({
              type: contactData.type,
              contact: contactData.contact,
              responsables: [responsableId]
            });
            await newContact.save();

            // Ajouter le nouveau contact au responsable en utilisant l'opérateur de décomposition
            updatedResponsable.contacts = [...updatedResponsable.contacts, newContact._id];
            await updatedResponsable.save();
          }
        }
      } else {
        // Si l'ID du responsable n'est pas fourni, créer un nouveau responsable
        const newResponsable = new Responsable({
          nom: responsableData.nom,
          prenom: responsableData.prenom,
          fonction: responsableData.fonction,
          client: clientId,
          contacts: []
        });
        await newResponsable.save();

        // Créer les nouveaux contacts pour ce responsable
        for (const contactData of responsableData.contacts) {
          const newContact = new Contact({
            type: contactData.type,
            contact: contactData.contact,
            responsables: [newResponsable._id]
          });
          await newContact.save();

          // Initialiser la liste de contacts du nouveau responsable si elle n'existe pas
          if (!newResponsable.contacts) {
            newResponsable.contacts = [];
          }

          // Ajouter le nouveau contact au responsable en utilisant l'opérateur de décomposition
          newResponsable.contacts = [...newResponsable.contacts, newContact._id];
        }
        await newResponsable.save();

        // Ajouter le nouveau responsable au client en utilisant l'opérateur de décomposition
        updatedClient.responsables = [...(updatedClient.responsables || []), newResponsable._id];
        await updatedClient.save();
      }
    }

    // Répondre avec les informations mises à jour du client
    res.status(200).json({ data: updatedClient });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


exports.deleteClient = asyncHandler(async (req, res) => {
    try {
        const clientId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(clientId)) {
            return res.status(400).json({ error: 'Invalid client ID' });
        }

        const deletedClient = await Client.findByIdAndDelete(clientId);

        if (!deletedClient) {
            return res.status(404).json({ error: 'Client not found' });
        }

        // Trouver et supprimer les responsables associés
        const responsables = await Responsable.find({ client: clientId });
        for (const responsable of responsables) {
            // Supprimer les contacts associés à chaque responsable
            await Contact.deleteMany({ responsables: responsable._id });
            // Supprimer le responsable
            await Responsable.findByIdAndDelete(responsable._id);
        }

        res.status(200).json({ message: 'Client and associated data deleted', data: deletedClient });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});




    