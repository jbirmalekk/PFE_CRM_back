const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Permission = require('../models/permissionModel');
const Group=require('../models/groupModel');

// Create a new permission
exports.createPermission = asyncHandler(async (req, res, next) => {
    try {
        const group = await Group.findById(req.body.groupId);
        if (!group) {
            return res.status(404).json({ error: 'Group not found' });
        }

        const permission = await Permission.create({
            designation: req.body.designation,
            description: req.body.description,
            group: group._id
        });

        group.permissions.push(permission._id);
        await group.save();

        res.status(201).json({ data: permission });
    } catch (error) {
        next(error);
    }
});


// Get all permissions
exports.getPermissions = asyncHandler(async (req, res, next) => {
    try {
        const permissions = await Permission.find();
        res.status(200).json({ data: permissions });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Get one permission by ID
exports.getOnePermission = asyncHandler(async (req, res, next) => {
    try {
        const permissionId = req.params.id;
        if (!permissionId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid Permission ID' });
        }
        const permission = await Permission.findById(permissionId);
        if (!permission) {
            return res.status(404).json({ error: 'Permission not found' });
        }
        res.status(200).json({ data: permission });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Update one permission by ID
exports.updateOnePermission = asyncHandler(async (req, res, next) => {
    try {
        const updatePermissionId = req.params.id;
        if (!updatePermissionId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid updatePermission ID' });
        }
        const updateData = {
            designation: req.body.designation,
            description: req.body.description,
        };
        const updatedPermission = await Permission.findOneAndUpdate(
            { _id: updatePermissionId },
            { $set: updateData },
            { new: true }
        );
        if (updatedPermission) {
            res.status(200).json({ data: updatedPermission });
        } else {
            res.status(404).json({ error: 'Permission not found or not modified' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Delete one permission by ID
exports.deleteOnePermission = asyncHandler(async (req, res, next) => {
    try {
        const deletePermissionId = req.params.id;
        const permission = await Permission.findById(deletePermissionId);
        if (!permission) {
            return res.status(404).json({ error: 'Permission not found' });
        }
        // Update the Group to remove the Permission
        await Group.findByIdAndUpdate(permission.group, {
            $pull: { permissions: deletePermissionId },
        });
        const result = await Permission.deleteOne({ _id: deletePermissionId });
        if (result.deletedCount > 0) {
            res.status(200).json({ message: 'Permission deleted successfully' });
        } else {
            res.status(404).json({ error: 'Permission not found or not deleted' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
