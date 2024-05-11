const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const slugify = require('slugify');
const Group = require('../../models/groupModel');
const   Categorie = require('../../models/categorieModel');

exports.createPermissionValidator = [
  check('designation')
    .notEmpty()
    .withMessage('Designation required')
    .isLength({ min: 3 })
    .withMessage('Designation must contain at least 3 characters'),
  check('description')
    .notEmpty()
    .withMessage('Description required')
    .isLength({ min: 3 })
    .withMessage('Description must contain at least 3 characters'),
    check('groupId') // Validation for group ID
    .notEmpty()
    .optional() 
    .withMessage('Group ID required')
    .isMongoId() // Ensure it's a valid MongoDB ObjectId
    .withMessage('Invalid Group ID')
    .custom(async (value) => {
      // Validate that the group ID exists in the database
      const group = await Group.findById(value);
      if (!group) {
        throw new Error('Group not found');
      }
    }),
    check('categorieId') // Validation for categorie ID
    .notEmpty()
    .withMessage('categorie ID required')
    .isMongoId() // Ensure it's a valid MongoDB ObjectId
    .withMessage('Invalid categorie ID')
    .custom(async (value) => {
      // Validate that the group ID exists in the database
      const categorie = await Categorie.findById(value);
      if (!categorie) {
        throw new Error('categorie not found');
      }
    }),
  validatorMiddleware,
];

exports.getOnePermissionValidator = [
  check('id')
    .notEmpty()
    .withMessage('Permission ID required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid Permission ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid Permission ID format'),
  validatorMiddleware,
];

exports.updateOnePermissionValidator = [
  check('id')
    .notEmpty()
    .withMessage('Permission ID required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid Permission ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid Permission ID format'),
  check('designation')
    .optional()
    .isLength({ min: 3 }),
  check('description')
    .optional()
    .isLength({ min: 3 }),
  validatorMiddleware,
];


exports.deleteOnePermissionValidator = [
  check('id')
    .notEmpty()
    .withMessage('Permission ID required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid Permission ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid Permission ID format'),
  validatorMiddleware,
];

module.exports = {
  createPermissionValidator: exports.createPermissionValidator,
  deleteOnePermissionValidator: exports.deleteOnePermissionValidator,
  updateOnePermissionValidator: exports.updateOnePermissionValidator,
  getOnePermissionValidator: exports.getOnePermissionValidator,
};
