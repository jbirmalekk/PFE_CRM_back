const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Permission = require('../models/permissionModel');
const Groupe=require('../models/groupModel');

// Create a new permission
exports.createPermission = asyncHandler(async (req, res, next) => {
    try {
        // Créer d'abord la permission
        const permission = await Permission.create({
            designation: req.body.designation,
            description: req.body.description,
        });

        // Répondre avec la permission nouvellement créée
        res.status(201).json({ data: permission });
    } catch (error) {
        // Passer l'erreur au middleware de gestion des erreurs
        next(error);
    }
});



// Get all permissions
exports.getPermissions = asyncHandler(async (req, res, next) => {
    try {
        const permissions = await Permission.find().populate("groupes");
        res.status(200).json({ data: permissions });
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