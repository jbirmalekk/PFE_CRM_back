const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Crm = require('../models/crmModel');
const Client = require('../models/clientModel');
const User = require('../models/userModel');
const Evenement = require('../models/evenementModel');

// Exemple de fonction pour calculer l'avancement
function calculateAvancement() {
    // Remplacez par votre logique de calcul de l'avancement
    return 50; // Par exemple, une valeur fixe
}

exports.createCrm = asyncHandler(async (req, res, next) => {
    try {
        const { clientIds, eventIds, userIds, date } = req.body;

        if (!Array.isArray(clientIds) || !Array.isArray(eventIds) || !Array.isArray(userIds) || !date) {
            return next(new ApiError('Tous les champs sont requis et doivent être des tableaux', 400));
        }

        const avancement = calculateAvancement(); // Remplacez par votre logique de calcul de l'avancement

        const newCrm = new Crm({
            Type: "event", // ou "planification" selon votre logique
            users: userIds,
            client: clientIds,
            evenements: eventIds,
            date: new Date(date),
            avancement: avancement
        });

        await newCrm.save();

        const populatedCrm = await Crm.findById(newCrm._id).populate([
            { path: 'client', model: 'Client' },
            { path: 'users', model: 'User' },
            { path: 'evenements', model: 'evenement' }
        ]);

        res.status(201).json({
            status: 'success',
            data: populatedCrm
        });

        console.log('Enregistrement CRM ajouté avec succès:', populatedCrm);
    } catch (error) {
        next(new ApiError('Erreur lors de l\'ajout de l\'enregistrement CRM', 500));
    }
});

exports.getAllCrm = asyncHandler(async (req, res, next) => {
    try {
        // Récupérer tous les clients avec des CRM associés
        const crms = await Crm.find();
        
        const uniqueClientIds = new Set();

        // Iterate through each Crm document
        for (const crm of crms) {
            // Add client IDs from current Crm document to the set
            if (crm.client && crm.client.length > 0) {
                crm.client.forEach(clientId => {
                    uniqueClientIds.add(clientId.toString()); // Ensure client ID is stored as string for consistency
                });
            }
        }

        // Convert set to array of unique client IDs
        const uniqueClientIdsArray = [...uniqueClientIds];

        // Query clients based on unique client IDs
        const clients = await Client.find({ _id: { $in: uniqueClientIdsArray } });
        const events = await Evenement.find().sort({ order: 1 });

        const result = [];

        // Parcourir les clients pour récupérer les CRM et événements associés
        for (const client of clients) {
            // Récupérer les CRM associés à ce client avec population des utilisateurs et événements
            const clientCrms = await Crm.find({ client: client._id }).populate([
                { path: 'users', model: 'User' },
                { path: 'client', model: 'Client' },
                { path: 'evenements', model: 'evenement',}
            ]);
            const clientCrm = []
            for (const [index, event] of events.entries()) {
                const filteredCrms = clientCrms.filter(crm => {
                    // Check if any evenement in the evenements array matches the staticEvenementId
                    return crm.evenements.some(evenement => evenement._id.toString() === event._id.toString());
                });
                if (filteredCrms.length > 0) {
                    clientCrm.push(filteredCrms[0])
                } else {
                    clientCrm.push(event)
                }
            }
            result.push(clientCrm)
        }
        res.status(200).json(result);
        // Parcourir les CRM trouvés pour ce client
    } catch (error) {
        console.error('Erreur lors de la récupération des enregistrements CRM:', error);
        next(new ApiError('Erreur lors de la récupération des enregistrements CRM', 500));
    }
})
