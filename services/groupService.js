const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Groupe = require('../models/groupModel');
const Categorie = require('../models/categorieModel');
const Permission =require('../models/permissionModel');
const { label } = require('@hapi/joi/lib/base');


// @desc    creategroup
// @route   post /api/auth/createGroup
// @access  Public
// exports.createGroup = asyncHandler(async (req, res, next) => {
//   try {
//       // Récupérer les IDs de catégorie et de permission depuis une source externe (ex: req.body.categorieId, req.body.permissionId)
//       // if (!req.body.categorieId) {
//       //   return res.status(400).json({ error: 'categorieId is required' });
//       // } 
//       // if (!req.body.permissionId) {
//       //   return res.status(400).json({ error: 'categorieId is required' });
//       // }


//       // Créer d'abord le groupe en spécifiant les IDs de catégorie et de permission
//       const group = await Groupe.create({
//           label: req.body.label,
//           categories: req.body.categorieId,
//           permissions: req.body.permissionId,
//       });

//       // // Récupérer l'ID du groupe nouvellement créé
//       // const groupId = group._id;

//       // // Mettre à jour le groupe pour y ajouter les catégories
//       // if (categorieId) {
//       //     await Groupe.findByIdAndUpdate(groupId, { $push: { categories: categorieId } }, { new: true });
//       // }

//       // // Mettre à jour le groupe pour y ajouter les permissions
//       // if (permissionId) {
//       //     await Groupe.findByIdAndUpdate(groupId, { $push: { permissions: permissionId } }, { new: true });
//       // }

//       // // Récupérer le groupe mis à jour avec les catégories et permissions
//       // const updatedGroup = await Groupe.findById(groupId).populate('categories').populate('permissions');

//       // Répondre avec le groupe mis à jour
//       res.status(201).json({ data: group });
//   } catch (error) {
//       // Passer l'erreur au middleware de gestion des erreurs
//       next(error);
//   }
// });
exports.createGroup = asyncHandler(async (req, res, next) => {
  try {
      const { label, permissionId } = req.body;

      // Assurez-vous que categorieId et permissionId sont des tableaux
      //const categories = Array.isArray(categorieId) ? categorieId : [categorieId];
      const permissions = Array.isArray(permissionId) ? permissionId : [permissionId];

      // Créez le groupe avec les IDs de catégorie et de permission
      const group = new Groupe({
          label,
          //categories,
          permissions
      });

      // Sauvegardez le groupe dans la base de données
      await group.save();
      
      // Récupérez le groupe nouvellement créé avec les références peuplées
      const populatedGroup = await Groupe.findById(group._id)
          //.populate('categories')
          .populate('permissions');

      // Répondez avec le groupe peuplé
      res.status(201).json({ data: populatedGroup });
  } catch (error) {
      next(error);
  }
});




exports.getGroups = asyncHandler(async (req, res, next) => {
  try {
      const groupes = await Groupe.find()
          //.populate('categories')
          .populate('permissions');
      
      res.status(200).json({ data: groupes });
  } catch (error) {
      next(error);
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

      // If permissionId is provided in the request body, convert it to an array if it's not already
      const permissionId = req.body.permissionId;
      if (permissionId) {
          updateData.permissions = Array.isArray(permissionId) ? permissionId : [permissionId];
      }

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
  


  exports.linkGroupWithPermission = async (groupId, categorieId, permissionId) => {
    try {
        // Mettre à jour le groupe pour ajouter l'ID de la catégorie à sa liste de catégories
        await Groupe.findByIdAndUpdate(groupId, { $push: { categories: categorieId } }, { new: true });
  
        // Mettre à jour le groupe pour ajouter l'ID de la permission à sa liste de permissions
        await Groupe.findByIdAndUpdate(groupId, { $push: { permissions: permissionId } }, { new: true });
  
        // Récupérer le groupe mis à jour avec les catégories et permissions
        const updatedGroup = await Groupe.findById(groupId).populate('categories').populate('permissions');
  
        // Retourner le groupe mis à jour
        return updatedGroup;
    } catch (error) {
        // En cas d'erreur, gérer l'erreur ou la renvoyer pour une gestion ultérieure
        throw error;
    }
  };
  
