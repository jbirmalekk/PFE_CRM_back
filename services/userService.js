const User = require('../models/userModel');
const factory = require('./factory');
const ApiError = require('../utils/apiError');
// @desc    Get list of users
// @route   GET /api/users
// @access  Private/Admin
exports.getUsers = factory.getAll(User);

// @desc    Get specific user by id
// @route   GET /api/users/:id
// @access  Private/Admin
exports.getOneUser  = factory.getOne(User);

exports.createUser = factory.createOne(User);

// @desc    Delete specific user
// @route   DELETE /api/users/:id
// @access  Private/Admin
exports.deleteOneUser = factory.deleteOne(User);

exports.updateOneUser = factory.updateOne(User);

exports.updateAdminUser = factory.updateOne (User);

exports.getUserByIdWithGroupsAndPermissions= factory.getUserByIdWithGroupsAndPermissions (User);

module.exports = {
    createUser: exports.createUser,
    getUsers: exports.getUsers,
    getOneUser: exports.getOneUser,
    deleteOneUser: exports.deleteOneUser,
    updateOneUser:exports.updateOneUser,
    updateAdminUser:exports.updateAdminUser,
    getUserByIdWithGroupsAndPermissions: exports.getUserByIdWithGroupsAndPermissions,
      
};