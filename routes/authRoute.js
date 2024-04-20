const express = require('express');
const router = express.Router();
router.use(express.urlencoded({ extended: true }));

const {
    signupValidator,
    loginValidator,
    forgotValidator,
    resetValidator,
    
    
    
} = require('../utils/validators/authValidator');
const {
    signup,
    login,
    forgotPassword,
    resetPassword,
    signout,
    
} = require('../services/authService');


// Routes with validation
router.route('/signup').post(signupValidator, signup);
router.route('/login').post(loginValidator, login);
router.route('/signout').delete( signout);
router.route('/forgotpassword').post(forgotValidator, forgotPassword);
router.route('/resetpasswordconfirm').post(resetValidator, resetPassword);
module.exports = router;