const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const slugify = require('slugify');
const categorie = require('../../models/categorieModel');

exports.categorieValidator = [
    check('Nom')
      .notEmpty()
      .withMessage('Designation required')
      .isLength({ min: 3 })
      .withMessage('Designation must contain at least 3 characters'),


   
    validatorMiddleware,
  ];

  exports.getOnecategorieValidator = [
    check('id')
      .notEmpty()
      .withMessage('categorie ID required')
      .isLength({ min: 24, max: 24 })
      .withMessage('Invalid categorie ID length (should be 24 characters)')
      .isMongoId()
      .withMessage('Invalid categorie ID format'),
    validatorMiddleware,
  ];
  exports.updateOnecategorieValidator = [
    check('id')
      .notEmpty()
      .withMessage('Permission ID required')
      .isLength({ min: 24, max: 24 })
      .withMessage('Invalid Permission ID length (should be 24 characters)')
      .isMongoId()
      .withMessage('Invalid Permission ID format'),
    check('Nom')
      .optional()
      .isLength({ min: 3 }),
    
    validatorMiddleware,
  ];
  exports.deleteOnecategorieValidator = [
    check('id')
      .notEmpty()
      .withMessage('categorie ID required')
      .isLength({ min: 24, max: 24 })
      .withMessage('Invalid categorie ID length (should be 24 characters)')
      .isMongoId()
      .withMessage('Invalid categorie ID format'),
    validatorMiddleware,
  ];
  
  module.exports = {
    categorieValidator: exports.categorieValidator,
    getOnecategorieValidator: exports .getOnecategorieValidator,
  updateOnecategorieValidator : exports.updateOnecategorieValidator,
  deleteOnecategorieValidator : exports .deleteOnecategorieValidator,


   
  };
  