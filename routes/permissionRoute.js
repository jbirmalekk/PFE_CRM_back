const express = require('express');
const router = express.Router();
router.use(express.urlencoded({ extended: true }));
const {
    createPermissionValidator,
    deleteOnePermissionValidator,
    updateOnePermissionValidator,
    getOnePermissionValidator,
    
    
} = require('../utils/validators/permissionValidator');
const {
    getPermissions,
    getOnePermission,
    createPermission, 
    updateOnePermission,
    deleteOnePermission,


} = require('../services/permissionService');

// Routes for creating a permission and getting all permissions
router.route('/createPermission').post(createPermissionValidator, createPermission);
router.route('/getPermissions').get(getPermissions);
router.route('/:id').get(getOnePermissionValidator, getOnePermission);
router.route('/updateOnePermission/:id').put(updateOnePermissionValidator, updateOnePermission);
router.route('/deleteOnePermission/:id').delete(deleteOnePermissionValidator, deleteOnePermission);

module.exports = router;
