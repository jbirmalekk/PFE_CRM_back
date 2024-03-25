const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const User = require('../../models/userModel');
const { check, validationResult } = require('express-validator');
const slugify = require('slugify');

const crypto = require('crypto');

exports.signupValidator = [
  check('firstname')
    .notEmpty()
    .withMessage('User required')
    .isLength({ min: 3 })
    .withMessage('firstname must contain at least 3 characters')
    .custom((val, { req }) => {
      req.body.slug = slugify(val);
      return true;
    }),

  check('lastname')
    .notEmpty()
    .withMessage('User required')
    .isLength({ min: 3 })
    .withMessage('lastname must contain at least 3 characters')
    .custom((val, { req }) => {
      req.body.slug = slugify(val);
      return true;
    }),

  check('email')
    .notEmpty()
    .withMessage('User required')
    .isEmail()
    .withMessage('Invalid email address')
    .custom((val) =>
      User.findOne({ email: val }).then((user) => {
        if (user) {
          return Promise.reject(new Error('Email already exists'));
        }
      })
    ),

    check('password')
    .notEmpty()
    .withMessage('Password required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 6 characters')
    .custom((password, { req }) => {
      if (password !== req.body.passwordConfirm) {
        throw new Error('Password Confirmation incorrect');
      }
      return true;
    }),

  check('passwordConfirm')
    .notEmpty()
    .withMessage('Password confirmation required'),

  validatorMiddleware,
];
exports.loginValidator =[
  check('email')
    .notEmpty()
    .withMessage('User required')
    .isEmail()
    .withMessage('Invalid email address'),
    

    check('password')
    .notEmpty()
    .withMessage('Password required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 6 characters'),
  validatorMiddleware,

];
exports.forgotValidator = [
  check('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email'),
  validatorMiddleware,
];


exports.resetValidator = [
  check('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 6 characters'),

  check('confirmpassword')
    .notEmpty()
    .withMessage('Confirm Password is required')
    .custom((value, { req }) => {
      if (value !== req.body.password) {
        throw new Error('Passwords do not match');
      }
      return true;
    }),

  check('token')
    .notEmpty()
    .withMessage('Token is required'),

  async (req, res, next) => {
    const errors = validationResult(req);
    const token = req.body.token
    const decodedToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    console.log('Searching for token:', req.body.token);


    try {
      const user = await User.findOne({
        passwordResetToken: decodedToken,
        passwordResetTokenExpires: { $gt: Date.now() },
      });

      if (!user) {
        return res.status(404).json({ message: 'Invalid or expired token' });
      }

      req.user = user;
      next();
    } catch (error) {
      return res.status(500).json({ message: 'Internal server error' });
    }
  },
  validatorMiddleware,
];
module.exports = {
  signupValidator: exports.signupValidator,
  loginValidator : exports.loginValidator,
  forgotValidator:exports.forgotValidator,
  resetValidator:exports.resetValidator,

};