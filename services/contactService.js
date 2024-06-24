const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const contact = require('../models/contactModel');
const responsable = require ('../models/responsableModel');

exports.createcontact = asyncHandler(async (req, res, next) => {
    try {
        const contactData = {
            type: req.body.type,
            contact: req.body.contact,
            responsables: req.body.responsableid // Assume this is an array
        };
        const contacts =await contact.create(contactData);
        res.status(201).json({ data: contacts });
    } catch (error) {
        next(error);
    }
});

exports.getcontacts = asyncHandler(async (req, res) => {
        try {
            const contacts = await contact.find().populate('responsables');;
            res.status(200).json({ data: contacts });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    
});
    
exports.getcontactById = asyncHandler(async (req, res) => {
    try {
        const contactId = req.params.id;

        if (!contactId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid contact ID' });
        }

        const contacts = await contact.findById(contactId).populate('responsables');;

        if (!contact) {
            return res.status(404).json({ error: 'Rcontact not found' });
        }

        res.status(200).json({ data: contacts });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
exports.updatecontact = asyncHandler(async (req, res) => {
    try {
        // Get the responsable ID from the request parameters
        const contactId = req.params.id;
    
        // Validate that the responsableId is a valid MongoDB ObjectId
        if (!contactId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid contact ID' });
        }
    
        // Extract the fields to be updated from the request body
        const updateData = {
            type: req.body.type,
            contact: req.body.contact,
            responsables: req.body.responsableid 
         
        };
    
        // Log the update data
        console.log('Update Data:', updateData);
    
        // Use Mongoose's findOneAndUpdate method to update the responsable
        const updatecontact  = await contact.findOneAndUpdate(
          { _id: contactId },
          { $set: updateData },
          { new: true } // Returns the modified document
        ).populate('responsables');
    
        // Log the result of the update operation
        console.log('Update Result:', updatecontact );
    
        // Check if the responsable was found and updated
        if (updatecontact ) {
          // Send the updated responsable as a JSON response
          res.status(200).json({ data: updatecontact  });
        } else {
          // Handle the case where the responsable was not found or not modified
          res.status(404).json({ error: 'contact not found or not modified' });
      }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
exports.deletecontact = asyncHandler(async (req, res) => {
    try {
        // Get the responsable ID from the request parameters
        const contactId = req.params.id;

        // Validate that the responsableId is a valid MongoDB ObjectId
        if (!contactId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid contact ID' });
        }

        // Use Mongoose's deleteOne method to delete the responsable
        const result = await contact.deleteOne({ _id: contactId});

        // Check if the responsable was found and deleted
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'contact  not found' });
        }

        // Send the deleted responsable as a JSON response
        res.status(200).json({ message: 'contact deleted', data: { _id:contactId} });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

     