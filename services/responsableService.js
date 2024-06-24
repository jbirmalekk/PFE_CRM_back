const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const responsable = require('../models/responsableModel');
const Client = require('../models/clientModel');

exports.createresponsable = asyncHandler(async (req, res, next) => {
    try{
      const responsables =await responsable.create({
        nom:req.body.nom,
        prenom:req.body.prenom,
        fonction:req.body.fonction,
        client: req.body.clientid
        

      });
      res.status(201).json({data: responsables});

    }catch(error){
        next(error);
    }});

    exports.getresponsbles = asyncHandler(async (req, res) => {
        try {
            const responsables = await responsable.find().populate('client');;
            res.status(200).json({ data: responsables });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    
    });
    
exports.getResponsableById = asyncHandler(async (req, res) => {
    try {
        const responsableId = req.params.id;

        if (!responsableId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid responsable ID' });
        }

        const responsables = await responsable.findById(responsableId);

        if (!responsable) {
            return res.status(404).json({ error: 'Responsable not found' });
        }

        res.status(200).json({ data: responsables });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
exports.updateResponsable = asyncHandler(async (req, res) => {
    try {
        // Get the responsable ID from the request parameters
        const responsableId = req.params.id;
    
        // Validate that the responsableId is a valid MongoDB ObjectId
        if (!responsableId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid responsable ID' });
        }
    
        // Extract the fields to be updated from the request body
        const updateData = {
            nom: req.body.nom,
            prenom: req.body.prenom,
            fonction: req.body. fonction,
            client: req.body.clientid
         
        };
    
        // Log the update data
        console.log('Update Data:', updateData);
    
        // Use Mongoose's findOneAndUpdate method to update the responsable
        const updatedResponsable = await responsable.findOneAndUpdate(
          { _id: responsableId },
          { $set: updateData },
          { new: true } // Returns the modified document
        );
    
        // Log the result of the update operation
        console.log('Update Result:', updatedResponsable);
    
        // Check if the responsable was found and updated
        if (updatedResponsable) {
          // Send the updated responsable as a JSON response
          res.status(200).json({ data: updatedResponsable });
        } else {
          // Handle the case where the responsable was not found or not modified
          res.status(404).json({ error: 'Responsable not found or not modified' });
      }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
exports.deleteResponsable = asyncHandler(async (req, res) => {
    try {
        // Get the responsable ID from the request parameters
        const responsableId = req.params.id;

        // Validate that the responsableId is a valid MongoDB ObjectId
        if (!responsableId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid responsable ID' });
        }

        // Use Mongoose's deleteOne method to delete the responsable
        const result = await responsable.deleteOne({ _id: responsableId });

        // Check if the responsable was found and deleted
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'Responsable not found' });
        }

        // Send the deleted responsable as a JSON response
        res.status(200).json({ message: 'Responsable deleted', data: { _id: responsableId } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

     