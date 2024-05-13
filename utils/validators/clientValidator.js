const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');
const client = require('../../models/clientModel');

exports.createClientValidator = [
    check('nom')
      .notEmpty()
      .withMessage('nom required')
      .isLength({ min: 3 })
      .withMessage('nom must contain at least 3 characters'),
    check('prenom')
      .notEmpty()
      .withMessage('prenom required')
      .isLength({ min: 3 })
      .withMessage('prenom must contain at least 3 characters'),  
    check('adresse')
      .notEmpty()
      .withMessage('nom required')
      .isLength({ min: 3 })
      .withMessage('adresse must contain at least 3 characters'),
    check('email')
      .notEmpty()
      .withMessage('nom required')
      .isEmail()
      .withMessage('Invalid email address')
      .custom((val) =>
        client.findOne({ email: val }).then((Client) => {
          if (Client) {
            return Promise.reject(new Error('Email already exists'));
          }
        })
      ),
    check('telephone')
      .notEmpty()
      .withMessage('Téléphone requis')
      .isNumeric()
      .withMessage('Le téléphone doit être un nombre')
      .isLength({ min: 8 })
      .withMessage('Le téléphone doit contenir au moins 8 chiffres'),
    check('entreprise')
      .notEmpty()
      .withMessage('entreprise required')
      .isLength({ min: 3 })
      .withMessage('entreprise must contain at least 3 characters'), 


   
    validatorMiddleware,
  ];

  exports.getOneClientValidator = [
    check('id')
      .notEmpty()
      .withMessage('client ID required')
      .isLength({ min: 24, max: 24 })
      .withMessage('Invalid client ID length (should be 24 characters)')
      .isMongoId()
      .withMessage('Invalid client ID format'),
    validatorMiddleware,
  ];
  exports.updateOneClientValidator = [
    check('id')
      .notEmpty()
      .withMessage('ID client requis')
      .isLength({ min: 24, max: 24 })
      .withMessage('Longueur ID client invalide (doit contenir 24 caractères)')
      .isMongoId()
      .withMessage('Format ID client invalide'),
    check('nom')
      .optional()
      .isLength({ min: 3 })
      .withMessage('lastname must contain at least 3 characters')
      .custom((value, { req }) => {
        if (!req.body.nom) {
          throw new Error('Nom requis');
        }
        return true;
      }),
    check('prenom')
      .optional()
      .isLength({ min: 3 })
      .withMessage('lastname must contain at least 3 characters')
      .custom((value, { req }) => {
        if (!req.body.prenom) {
          throw new Error('Prénom requis');
        }
        return true;
      }),
    check('adresse')
      .optional()
      .isLength({ min: 3 })
      .withMessage('lastname must contain at least 3 characters')
      .custom((value, { req }) => {
        if (!req.body.adresse) {
          throw new Error('Adresse requise');
        }
        return true;
      }),
    check('email')
      .optional()
      .isEmail()
      .withMessage('Adresse email invalide')
      .custom((value, { req }) => {
        if (!req.body.email) {
          throw new Error('Email requis');
        }
        return true;
      }),
      
    check('telephone')
      .optional()
      .isNumeric()
      .withMessage('Le téléphone doit être un nombre')
      .isLength({ min: 8 })
      .withMessage('Le téléphone doit contenir au moins 8 chiffres')
      .custom((value, { req }) => {
        if (!req.body.telephone) {
          throw new Error('Téléphone requis');
        }
        return true;
      }),
      
    check('entreprise')
      .optional()
      .isLength({ min: 3 })
      .withMessage('entreprise must contain at least 3 characters')
      .custom((value, { req }) => {
        if (!req.body.entreprise) {
          throw new Error('Entreprise requise');
        }
        return true;
      }),
    validatorMiddleware,
  ];
  
  exports.deleteOneClientValidator = [
    check('id')
      .notEmpty()
      .withMessage('client ID required')
      .isLength({ min: 24, max: 24 })
      .withMessage('Invalid client ID length (should be 24 characters)')
      .isMongoId()
      .withMessage('Invalid client ID format'),
    validatorMiddleware,
  ];
  
  module.exports = {
    createClientValidator: exports.createClientValidator,
    getOneClientValidator: exports .getOneClientValidator,
    updateOneClientValidator : exports.updateOneClientValidator,
    deleteOneClientValidator : exports .deleteOneClientValidator,


   
  };
  