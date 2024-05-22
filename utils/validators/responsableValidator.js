const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');


exports.createResponsableValidator = [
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
    check('fonction')
      .notEmpty()
      .withMessage('nom required')
      .isLength({ min: 3 })
      .withMessage('fonction must contain at least 3 characters'),
      validatorMiddleware,
    ];
    exports.getOneResValidator = [
        check('id')
          .notEmpty()
          .withMessage('res ID required')
          .isLength({ min: 24, max: 24 })
          .withMessage('Invalid res ID length (should be 24 characters)')
          .isMongoId()
          .withMessage('Invalid res ID format'),
        validatorMiddleware,
      ];
      exports.updateOneResValidator = [
        check('id')
          .notEmpty()
          .withMessage('ID res requis')
          .isLength({ min: 24, max: 24 })
          .withMessage('Longueur ID res invalide (doit contenir 24 caractères)')
          .isMongoId()
          .withMessage('Format ID res invalide'),
        check('nom')
          .optional()
          .isLength({ min: 3 })
          .withMessage('firstname must contain at least 3 characters')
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
        check(' fonction')
          .optional()
          .isLength({ min: 3 })
          .withMessage('lastname must contain at least 3 characters')
          .custom((value, { req }) => {
            if (!req.body.adresse) {
              throw new Error('fonction requise');
            }
            return true;
          }),
        
        validatorMiddleware,
      ];
      exports.deleteOneResValidator = [
        check('id')
          .notEmpty()
          .withMessage('res ID required')
          .isLength({ min: 24, max: 24 })
          .withMessage('Invalid res ID length (should be 24 characters)')
          .isMongoId()
          .withMessage('Invalid res ID format'),
        validatorMiddleware,
      ];
      
    module.exports = {
        createResponsableValidator: exports.createResponsableValidator,
        getOneResValidator :exports.getOneResValidator,
        updateOneResValidator :exports.updateOneResValidator,
        deleteOneResValidator:exports.deleteOneResValidator,
    };