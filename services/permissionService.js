const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Permission = require('../models/permissionModel');
const Groupe = require('../models/groupModel');0
const Categorie = require('../models/categorieModel');

// Create a new permission
exports.createPermission = asyncHandler(async (req, res) => {
  try {
    const { designation, description, active, categorieId } = req.body;

    if (!categorieId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid categorie ID' });
    }

    const existingCategorie = await Categorie.findById(categorieId);
    if (!existingCategorie) {
      return res.status(404).json({ error: 'Categorie not found' });
    }

    const newPermission = new Permission({
      designation,
      description,
      active,
      categorie: categorieId, // Ensure the category ID is correctly saved
    });
    await newPermission.save();

    existingCategorie.permissions.push(newPermission._id);
    await existingCategorie.save();

    res.status(201).json({
      message: 'Permission created and added to category',
      data: newPermission,
    });
  } catch (error) {
    console.error('Error during permission creation:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});





exports.getOnePermission = asyncHandler(async (req, res) => {
  try {
    // Get the permission ID from the request parameters
    const permissionId = req.params.id;

    // Validate that the permissionId is a valid MongoDB ObjectId
    if (!permissionId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid permission ID' });
    }

    // Fetch the permission by ID
    const permission = await Permission.findById(permissionId);

    // Check if the permission exists
    if (!permission) {
      return res.status(404).json({ error: 'Permission not found' });
    }

    // Send the retrieved permission as a JSON response
    res.status(200).json({ data: permission });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


// Get all permissions
exports.getPermissions = asyncHandler(async (req, res, next) => {
  try {
    const permissions = await Permission.find().populate('categorie');
    res.status(200).json({ data: permissions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


exports.updateOnePermission = asyncHandler(async (req, res) => {
  try {
    // Get the permission ID from the request parameters
    const permissionId = req.params.id;

    // Validate that the permissionId is a valid MongoDB ObjectId
    if (!permissionId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid permission ID' });
    }

    // Extract the fields to be updated from the request body
    const updateData = {
      designation: req.body.designation,
      description: req.body.description,
      active: req.body.active !== undefined ? req.body.active : false,
      categorie: req.body.categorieId
    };

    // Log the update data
    console.log('Update Data:', updateData);

    // Use Mongoose's findOneAndUpdate method to update the permission
    const updatedPermission = await Permission.findOneAndUpdate(
      { _id: permissionId },
      { $set: updateData },
      { new: true } // Returns the modified document
    );

    // Log the result of the update operation
    console.log('Update Result:', updatedPermission);

    // Check if the permission was found and updated
    if (updatedPermission) {
      // Send the updated permission as a JSON response
      res.status(200).json({ data: updatedPermission });
    } else {
      // Handle the case where the permission was not found or not modified
      res.status(404).json({ error: 'Permission not found or not modified' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
exports.deleteOnePermission = asyncHandler(async (req, res) => {
  try {
    // Get the permission ID from the request parameters
    const permissionId = req.params.id;

    // Validate that the permissionId is a valid MongoDB ObjectId
    if (!permissionId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid permission ID' });
    }

    // Use Mongoose's deleteOne method to delete the permission
    const result = await Permission.deleteOne({ _id: permissionId });

    // Check if the permission was found and deleted
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'Permission not found' });
    }

    // Send the deleted permission as a JSON response
    res.status(200).json({ message: 'Permission deleted', data: { _id: permissionId } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


exports.linkPermissionWithGroup = async (permissionId, groupId) => {
  try {
    // Mettre à jour la permission pour ajouter l'ID du groupe à sa liste de groupes
    await Permission.findByIdAndUpdate(permissionId, { $push: { groupes: groupId } }, { new: true });

    // Récupérer la permission mise à jour avec les groupes
    const updatedPermission = await Permission.findById(permissionId).populate('groupes');

    // Retourner la permission mise à jour
    return updatedPermission;
  } catch (error) {
    // En cas d'erreur, gérer l'erreur ou la renvoyer pour une gestion ultérieure
    throw error;
  }
};
