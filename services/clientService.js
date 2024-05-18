const asyncHandler = require('express-async-handler');

const ApiError = require('../utils/apiError');
const client = require('../models/clientModel');

exports.createClient = asyncHandler(async (req, res, next) => {
  try {
      const clients = await client.create({
          nom: req.body.nom,
          prenom: req.body.prenom,
          adresse: req.body.adresse,
          email: req.body.email,
          telephone: req.body.telephone,
          entreprise: req.body.entreprise,
          responsableid: req.body.responsableid  // Adding responsableid here
      });
      res.status(201).json({ data: clients });
  } catch (error) {
      next(error);
  }
});

      
exports.getAllClients = asyncHandler(async (req, res) => {
    try {
        const clients = await client.find();
        res.status(200).json({ data: clients });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }

});
exports.getClientById = asyncHandler(async (req, res, next) => {

    try {
        const clientId = req.params.id;

        if (!clientId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid client ID' });
        }
        const clients = await client.findById(clientId);

        if (!client) {
            return res.status(404).json({ error: 'client not found' });
        }

        res.status(200).json({ data: clients });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
   
});
exports.updateClient = asyncHandler(async (req, res) => {
    try {
        // Get the permission ID from the request parameters
        const clientId = req.params.id;
    
        // Validate that the permissionId is a valid MongoDB ObjectId
        if (!clientId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid client ID' });
        }
    
        // Extract the fields to be updated from the request body
        const updateData = {
            nom:req.body.nom,
            prenom:req.body.prenom,
            adresse:req.body.adresse,
            email:req.body.email,
            telephone:req.body.telephone,
            entreprise:req.body.entreprise,
            responsableid: req.body.responsableid 
        
        };
    
        // Log the update data
        console.log('Update Data:', updateData);
    
        // Use Mongoose's findOneAndUpdate method to update the permission
        const updatedClient = await client.findOneAndUpdate(
          { _id: clientId },
          { $set: updateData },
          { new: true } // Returns the modified document
        );
    
        // Log the result of the update operation
        console.log('Update Result:', updatedClient);
    
        // Check if the permission was found and updated
        if (updatedClient) {
          // Send the updated permission as a JSON response
          res.status(200).json({ data: updatedClient });
        } else {
          // Handle the case where the permission was not found or not modified
          res.status(404).json({ error: 'client not found or not modified' });
      }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
 
});
exports.deleteClient = asyncHandler(async (req, res) => {
    try {
        // Get the permission ID from the request parameters
        const clientId = req.params.id;
    
        // Validate that the permissionId is a valid MongoDB ObjectId
        if (!clientId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid categorie ID' });
        }
    
        // Use Mongoose's deleteOne method to delete the permission
        const result = await client.deleteOne({ _id: clientId });
    
        // Check if the permission was found and deleted
        if (result.deletedCount === 0) {
          return res.status(404).json({ error: 'client not found' });
        }
    
        // Send the deleted permission as a JSON response
        res.status(200).json({ message: 'client deleted', data: { _id: clientId } });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
      }

});




    