const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const User = require('../../models/userModel');
const { check, validationResult } = require('express-validator');
const slugify = require('slugify');
const bcrypt = require('bcrypt');
const Groupe = require('../../models/groupModel');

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

  check('groupId') // Validation for categorie ID
    .notEmpty()
    .withMessage('group ID required')
    .isMongoId() // Ensure it's a valid MongoDB ObjectId
    .withMessage('Invalid group ID')
    .custom(async (value) => {
      // Validate that the group ID exists in the database
      const groupes = await Groupe.findById(value);
      if (!groupes) {
        throw new Error('groupes not found');
      }
    }),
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

exports.updateUserValidator =async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    // Retrieve the user from the database based on id
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if the user provided both a new password and a current password
    const { firstname, lastname, email, currentPassword, newPassword, confirmPassword } = req.body;

    if ((firstname || lastname || email) && currentPassword) {
      // Update user information

      // Validate and update firstname if provided
      if (firstname) {
        req.body.slug = slugify(firstname);
      }

      // Validate and update lastname if provided
      if (lastname) {
        req.body.slug = slugify(lastname);
      }

      // Validate and update email if provided
      if (email) {
        // Check if the provided email is already in use by another user
        const existingUser = await User.findOne({ email });
        if (existingUser && req.params.id !== existingUser._id.toString()) {
          throw new Error('Email already in use');
        }
      }

      // Check if the current password provided by the user is correct
      const isCorrectPassword = await bcrypt.compare(currentPassword, user.password);
      if (!isCorrectPassword) {
        return res.status(400).json({ message: 'Incorrect current password' });
      }

      // Update user's password if newPassword is provided
      if (newPassword && newPassword !== confirmPassword) {
        return res.status(400).json({ message: 'Password confirmation incorrect' });
      }

      // If all checks pass, proceed to the next middleware
      req.user = user; // Attach user object to request for use in subsequent middleware
      next();
    } else if (currentPassword && newPassword && confirmPassword) {
      // Change user's password

      // Check if the current password provided by the user is correct
      const isCorrectPassword = await bcrypt.compare(currentPassword, user.password);
      if (!isCorrectPassword) {
        return res.status(400).json({ message: 'Incorrect current password' });
      }

      // Check if the password confirmation matches the new password
      if (newPassword !== confirmPassword) {
        return res.status(400).json({ message: 'Password confirmation incorrect' });
      }

      // If all checks pass, proceed to the next middleware
      req.user = user; // Attach user object to request for use in subsequent middleware
      next();
    } else {
      return res.status(400).json({ message: 'Invalid request. Please provide necessary fields.' });
    }
  } catch (error) {
    // Handle any unexpected errors
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};


exports.updateAdminUserValidator = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    // Retrieve the user from the database based on id
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if at least one field to update is provided
    const { firstname, lastname, email, position,groupId, newPassword } = req.body;

    if (firstname || lastname || email || position||groupId || newPassword) {
      // Create updateData object to store the fields to be updated
      const updateData = {};

      // Update user information

      // Validate and update firstname if provided
      if (firstname) {
        updateData.firstname = firstname;
        updateData.slug = slugify(firstname);
      }

      // Validate and update lastname if provided
      if (lastname) {
        updateData.lastname = lastname;
        updateData.slug = slugify(lastname);
      }

      // Validate and update email if provided
      if (email) {
        // Check if the provided email is already in use by another user
        const existingUser = await User.findOne({ email });
        if (existingUser && req.params.id !== existingUser._id.toString()) {
          return res.status(400).json({ message: 'Email already in use' });
        }
        updateData.email = email;
      }
      if (position) {
        updateData.position = position;
        updateData.slug = slugify(position);
      }

      // Update groupId if provided
      if (groupId) {
        updateData.groupes = [groupId]; // Update groupes field with new groupId
      }

      // Update password if provided
      if (newPassword) {
        const hashedPassword = await bcrypt.hash(newPassword, 8);
        updateData.password = hashedPassword;
      }

      // Save the updated user to the database
      const updatedUser = await User.findByIdAndUpdate(
        req.params.id, 
        updateData, 
        { new: true }
      ).populate('groupes');

      // Return the updated user data in the response
      return res.status(200).json({ message: 'User updated successfully', user: updatedUser });
    } else {
      return res.status(400).json({ message: 'Invalid request. Please provide necessary fields.' });
    }
  } catch (error) {
    // Handle any unexpected errors
    console.error(error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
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
    updateAdminUserValidator: exports.updateAdminUserValidator,

};