const express = require('express');
const router = express.Router();
router.use(express.urlencoded({ extended: true }));

const {
    createUserValidator,
    getUserValidator,
    updateUserValidator,
    deleteUserValidator,
    checkPassword,
    chnageUserPasswordValidator,
} = require('../utils/validators/userValidator');
const {
    getUsers,
    getOneUser,
    createUser,
    updateOneUser,
    deleteOneUser,
} = require('../services/userService');



// Specific routes first
router.route('/:id').get(getUserValidator, getOneUser);
router.route('/').get(getUsers);

// Routes with validation
router.route('/addUser').post(createUserValidator, createUser);
//router.route('/update/:id').put(updateUserValidator,chnageUserPasswordValidator , updateOneUser);
//router.route('/updatePas/:id').put(chnageUserPasswordValidator , updateOneUser);


router.route('/update/:id').put(
    updateUserValidator,
    (req, res, next) => {
      if (req.body.firstname || req.body.lastname || req.body.email) {
        checkPassword(req, res, next);
      } else {
        chnageUserPasswordValidator(req, res, next);
      }
    },
    updateOneUser
);

router.route('/delete/:id').delete(deleteUserValidator, deleteOneUser);
module.exports = router;
