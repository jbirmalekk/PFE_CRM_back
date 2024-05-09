const Group = require('../../models/groupModel');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const { check, validationResult } = require('express-validator');
const slugify = require('slugify');

exports.createGroupValidator = [
  check('label')
    .notEmpty()
    .withMessage('Label is required')
    .isLength({ min: 5 })
    .withMessage('Label must contain at least 3 characters')
    .custom((value, { req }) => {
      // Generate slug from label and attach it to request body
      req.body.slug = slugify(value);
      return true;
    }),
  validatorMiddleware,
];

exports.getOneGroupValidator = [
  check('id')
    .notEmpty()
    .withMessage('Group ID is required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid Group ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid Group ID format'),
  validatorMiddleware,
];

exports.updateOneGroupValidator = [
  check('id')
    .notEmpty()
    .withMessage('Group ID is required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid Group ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid Group ID format'),
  check('label')
    .optional()
    .isLength({ min: 3 })
    .withMessage('Label must contain at least 3 characters if provided'),
  validatorMiddleware,
];

exports.deleteOneGroupValidator = [
  check('id')
    .notEmpty()
    .withMessage('Group ID is required')
    .isLength({ min: 24, max: 24 })
    .withMessage('Invalid Group ID length (should be 24 characters)')
    .isMongoId()
    .withMessage('Invalid Group ID format'),
  validatorMiddleware,
];

module.exports = {
  createGroupValidator: exports.createGroupValidator,
  deleteOneGroupValidator: exports.deleteOneGroupValidator,
  updateOneGroupValidator: exports.updateOneGroupValidator,
  getOneGroupValidator: exports.getOneGroupValidator,
};
