const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const categorie = require('../models/categorieModel');
const Permission =require('../models/permissionModel');

    exports.createcategorie = asyncHandler(async (req, res, next) => {
        try {
            // Créer d'abord la permission sans groupe
            const categories = await categorie .create({
              Nom: req.body.Nom,
             // Permission:req.body.permissionId,
               
            });
      
            // Répondre avec la permission nouvellement créée
            res.status(201).json({ data: categories  });
        } catch (error) {
            // Passer l'erreur au middleware de gestion des erreurs
            next(error);
        }
      });
      
      exports.getOnecategorie = asyncHandler(async (req, res) => {
        try {
            // Get the permission ID from the request parameters
            const categorieId = req.params.id;
    
            // Validate that the permissionId is a valid MongoDB ObjectId
            if (!categorieId.match(/^[0-9a-fA-F]{24}$/)) {
                return res.status(400).json({ error: 'Invalid categorie ID' });
            }
    
            // Fetch the permission by ID
            const categories = await categorie.findById(categorieId);
    
            // Check if the permission exists
            if (!categorie) {
                return res.status(404).json({ error: 'categorie not found' });
            }
    
            // Send the retrieved permission as a JSON response
            res.status(200).json({ data: categories });
        } catch (error) {
            console.error(error);
            res.status(500).json({ error: 'Internal Server Error' });
        }
    });
    exports.getcategories = asyncHandler(async (req, res, next) => {
      try {
          const categories = await categorie.find().populate({path:"permissions"});
          res.status(200).json({ data: categories });
      } catch (error) {
          console.error(error);
          res.status(500).json({ error: 'Internal Server Error' });
      }
  });
  exports.updateOnecategorie = asyncHandler(async (req, res) => {
    try {
      // Get the permission ID from the request parameters
      const categorieId = req.params.id;
  
      // Validate that the permissionId is a valid MongoDB ObjectId
      if (!categorieId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid categorie ID' });
      }
  
      // Extract the fields to be updated from the request body
      const updateData = {
        Nom: req.body.Nom,
      
      };
  
      // Log the update data
      console.log('Update Data:', updateData);
  
      // Use Mongoose's findOneAndUpdate method to update the permission
      const updatedcategorie = await categorie.findOneAndUpdate(
        { _id: categorieId },
        { $set: updateData },
        { new: true } // Returns the modified document
      );
  
      // Log the result of the update operation
      console.log('Update Result:', updatedcategorie);
  
      // Check if the permission was found and updated
      if (updatedcategorie) {
        // Send the updated permission as a JSON response
        res.status(200).json({ data: updatedcategorie });
      } else {
        // Handle the case where the permission was not found or not modified
        res.status(404).json({ error: 'categorie not found or not modified' });
    }
} catch (error) {
  console.error(error);
  res.status(500).json({ error: 'Internal Server Error' });
}
});
exports.deleteOnecategorie = asyncHandler(async (req, res) => {
  try {
    // Get the permission ID from the request parameters
    const categorieId = req.params.id;

    // Validate that the permissionId is a valid MongoDB ObjectId
    if (!categorieId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid categorie ID' });
    }

    // Use Mongoose's deleteOne method to delete the permission
    const result = await categorie.deleteOne({ _id: categorieId });

    // Check if the permission was found and deleted
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: 'categorie not found' });
    }

    // Send the deleted permission as a JSON response
    res.status(200).json({ message: 'categorie deleted', data: { _id: categorieId } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

exports.addPermissionsTocategorie = asyncHandler(async (req, res) => {
  try {
    const { categorieId, permissionId } = req.body;

    // Validate category and permission IDs
    if (!categorieId.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ error: 'Invalid categorie ID' });
    }

    const existingcategorie = await categorie.findById(categorieId);
    if (!existingcategorie) {
      return res.status(404).json({ error: 'categorie not found' });
    }

    const existingPermission = await Permission.findById(permissionId);
    if (!existingPermission) {
      return res.status(404).json({ error: 'Permission not found' });
    }

    // Add permission to the category if it's not already added
    if (!existingcategorie.permissions.includes(permissionId)) {
      existingcategorie.permissions.push(permissionId);
      await existingcategorie.save();

      res.status(200).json({ message: 'Permission added to category', data: existingcategorie });
    } else {
      res.status(400).json({ error: 'Permission already exists in category' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});


