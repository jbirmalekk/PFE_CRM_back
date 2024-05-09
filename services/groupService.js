const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Groupe = require('../models/groupModel');
const { label } = require('@hapi/joi/lib/base');


// @desc    creategroup
// @route   post /api/auth/createGroup
// @access  Public
exports.createGroup = asyncHandler(async (req, res, next) => {
    try {
        // Créer d'abord le groupe sans spécifier les permissions
        const group = await Groupe.create({
            label: req.body.label,
        });

        // Récupérer l'ID du groupe nouvellement créé
        const groupId = group._id;

        // Récupérer l'ID de la permission depuis une source externe (ex: req.body.permissionId)
        const permissionId = req.body.permissionId; // Assurez-vous que req.body.permissionId est correctement défini

        // Mettre à jour le groupe pour y ajouter la permission
        await Groupe.findByIdAndUpdate(groupId, { $push: { permissions: permissionId } }, { new: true });

        // Récupérer le groupe mis à jour avec les permissions
        const updatedGroup = await Groupe.findById(groupId).populate('permissions');

        // Répondre avec le groupe mis à jour
        res.status(201).json({ data: updatedGroup });
    } catch (error) {
        // Passer l'erreur au middleware de gestion des erreurs
        next(error);
    }
});
exports.getGroups = asyncHandler(async (req, res, next) => {
    try {
        // Your logic to fetch groups from the database
        // For example:
        const groupes = await Groupe.find().populate("permissions");
  
        // Send the retrieved groups as a JSON response
        res.status(200).json({ data: groupes });
    } catch (error) {
        // Handle the error
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});   
exports.getOneGroup = asyncHandler(async (req, res) => {
    try {
      // Get the group ID from the request parameters
      const groupId = req.params.id;

      // Validate that the groupId is a valid MongoDB ObjectId
      if (!groupId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid group ID' });
      }

      // Fetch the group by ID
      const group = await Groupe.findById(groupId);

      // Check if the group exists
      if (!group) {
        return res.status(404).json({ error: 'Group not found' });
      }

      // Send the retrieved group as a JSON response
      res.status(200).json({ data: group });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
});


exports.updateGroup = asyncHandler(async (req, res) => {
    try {
      // Get the group ID from the request parameters
      const groupId = req.params.id;
  
      // Validate that the groupId is a valid MongoDB ObjectId
      if (!groupId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid group ID' });
      }
  
      // Extract the fields to be updated from the request body
      const updateData = {
        label: req.body.label,
      };
  
      // Log the update data
      console.log('Update Data:', updateData);
  
      // Use Mongoose's findOneAndUpdate method to update the group
      const updatedGroup = await Groupe.findOneAndUpdate(
        { _id: groupId },
        { $set: updateData },
        { new: true } // Returns the modified document
      );
  
      // Log the result of the update operation
      console.log('Update Result:', updatedGroup);
  
      // Check if the group was found and updated
      if (updatedGroup) {
        // Send the updated group as a JSON response
        res.status(200).json({ data: updatedGroup });
      } else {
        // Handle the case where the group was not found or not modified
        res.status(404).json({ error: 'Group not found or not modified' });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
  exports.deleteOneGroup = asyncHandler(async (req, res) => {
    try {
      // Get the group ID from the request parameters
      const groupId = req.params.id;
  
      // Validate that the groupId is a valid MongoDB ObjectId
      if (!groupId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid group ID' });
      }
  
      // Use Mongoose's deleteOne method to delete the group
      const result = await Groupe.deleteOne({ _id: groupId });
  
      // Check if the group was found and deleted
      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'Group not found' });
      }
  
      // Send the deleted group as a JSON response
      res.status(200).json({ message: 'Group deleted', data: { _id: groupId } });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
  


exports.linkGroupWithPermission = async (groupId, permissionId) => {
  try {
      // Mettre à jour le groupe pour ajouter l'ID de la permission à sa liste de permissions
      await Groupe.findByIdAndUpdate(groupId, { $push: { permissions: permissionId } }, { new: true });

      // Récupérer le groupe mis à jour avec les permissions
      const updatedGroup = await Groupe.findById(groupId).populate('permissions');

      // Retourner le groupe mis à jour
      return updatedGroup;
  } catch (error) {
      // En cas d'erreur, gérer l'erreur ou la renvoyer pour une gestion ultérieure
      throw error;
  }
};
