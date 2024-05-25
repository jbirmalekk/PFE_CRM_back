const express = require('express');
const router = express.Router();
router.use(express.urlencoded({ extended: true }));





const {
    createUserValidator,
    getUserValidator,
    updateUserValidator,
    deleteUserValidator,
    updateAdminUserValidator,
    getUserWithGroupsAndPermissionsValidator ,
} = require('../utils/validators/userValidator');
const {
    getUsers,
    getOneUser,
    createUser,
    updateOneUser,
    deleteOneUser,
    updateAdminUser,
    getUserByIdWithGroupsAndPermissions,
} = require('../services/userService');



// Routes with validation
router.route('/:id').get(getUserValidator,getOneUser);

router.route('/').get(getUsers);

router.route('/addUser').post(createUserValidator, createUser);

router.route('/update/:id').put(updateUserValidator, updateOneUser);

router.route('/updateAdminUser/:id').put( updateAdminUserValidator,updateAdminUser);

router.route('/delete/:id').delete(deleteUserValidator, deleteOneUser);

module.exports = router;
