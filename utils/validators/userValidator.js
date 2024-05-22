const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const User = require('../../models/userModel');
const { check, validationResult } = require('express-validator');
const slugify = require('slugify');
const bcrypt = require('bcrypt');

exports.createUserValidator = [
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
  // Generate verification token
  // (req, res, next) => {
  //   if (!req.body.verificationToken) {
  //     req.body.verificationToken = crypto.randomBytes(32).toString('hex');
  //   }
  //   next();
  // },

  validatorMiddleware,
];

exports.getUserValidator = [
  check('id')
    .notEmpty()
    .withMessage('User ID required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid user ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid user ID format'),

  validatorMiddleware,
];

exports.updateUserValidator = [
  check('id')
    .notEmpty()
    .withMessage('User ID required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid user ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid user ID format'),
    check('firstname')
    .optional()
    .custom((val, { req }) => {
      if (val && req.body.password) {
        req.body.slug = slugify(val);
        return true;
      } else if (val) {
        req.body.slug = slugify(val);
        throw new Error('Please enter your current password to update name');
      } else {
        return true;
      }
    }),
    check('lastname')
    .optional()
    .custom((val, { req }) => {
      if (val && req.body.password) {
        req.body.slug = slugify(val);
        return true;
      } else if (val) {
        req.body.slug = slugify(val);
        throw new Error('Please enter your current password to update name');
      } else {
        return true;
      }
    }),
   check('email')
    .optional() 
    .isEmail()
    .withMessage('Invalid email address')
    .custom((val, { req }) => {
      if (val && req.body.password) {
        return User.findOne({ email: val }).then((user) => {
          if (user) {
            return Promise.reject(new Error('E-mail already in user'));
          }
        });
      } else if (val) {
        return User.findOne({ email: val }).then((user) => {
          if (user) {
            throw new Error('Please enter your current password to update email');
          }
        });
      } else {
        return true;
      }
    }),

  validatorMiddleware,
];
exports.checkPassword = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  if (req.body.password) {
    // Verify password
    const isCorrectPassword = await bcrypt.compare(
      req.body.password,
      user.password
    );
    if (!isCorrectPassword) {
      return res.status(400).json({ message: 'Please enter your password' });
    }
  }

  next();
};

exports.chnageUserPasswordValidator = [
  check('id')
    .notEmpty()
    .withMessage('User ID required'),
  check("currentPassword")
    .notEmpty()
    .withMessage('You must enter your current password'),
  check('passwordConfirm')
    .notEmpty()
    .withMessage('You must enter the password confirm'),
  check('password')
    .notEmpty()
    .withMessage('You must enter new password')
    .custom(async (password, { req }) => {
      // Retrieve user from database based on id
      const user = await User.findById(req.params.id);
      if (!user) {
        throw new Error('User not found');
      }

      // Verify current password
      const isCorrectPassword = await bcrypt.compare(
        req.body.currentPassword,
        user.password
      );
      if (!isCorrectPassword) {
        throw new Error('Incorrect current password');
      }

      // Verify password confirmation
      if (password !== req.body.passwordConfirm) {
        throw new Error('Password confirmation incorrect');
      }

      return true;
    }),

  validatorMiddleware,
];

exports.chnageUserPasswordValidatorFunction = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  // If the user did not provide a password confirm, return an error message
  if (!req.body.passwordConfirm) {
    return res.status(400).json({ message: 'You must enter the password confirm' });
  }

  // If the user did not provide a new password or current password, return an error message
  if (!req.body.password || !req.body.currentPassword) {
    return res.status(400).json({ message: 'You must enter both a new password and a current password' });
  }

  next();
};

exports.getUserWithGroupsAndPermissionsValidator = [
  check('id')
    .notEmpty()
    .withMessage('User ID required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid user ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid user ID format'),

  validatorMiddleware,
];

exports.deleteUserValidator = [
  check('id')
    .notEmpty()
    .withMessage('User ID required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid user ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid user ID format'),

  validatorMiddleware,
];
module.exports = {
    createUserValidator: exports.createUserValidator,
    getUserValidator: exports.getUserValidator,
    deleteUserValidator: exports.deleteUserValidator,
    updateUserValidator:exports.updateUserValidator,
    checkPassword:exports.checkPassword,
    chnageUserPasswordValidator:exports.chnageUserPasswordValidator,
    chnageUserPasswordValidator: exports.chnageUserPasswordValidatorFunction,
    getUserWithGroupsAndPermissionsValidator:exports.getUserWithGroupsAndPermissionsValidator,

};