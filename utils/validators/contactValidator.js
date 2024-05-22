const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');


exports.createcontactValidator = [
    check('type')
      .notEmpty()
      .withMessage('type required')
      .isLength({ min: 3 })
      .withMessage('type must contain at least 3 characters'),
    check('contact')
      .notEmpty()
      .withMessage('contact required')
      .isLength({ min: 3 })
      .withMessage('contact must contain at least 3 characters'),  
   
      validatorMiddleware,
    ];
    exports.getOnecontactValidator = [
        check('id')
          .notEmpty()
          .withMessage('contact ID required')
          .isLength({ min: 24, max: 24 })
          .withMessage('Invalid contact ID length (should be 24 characters)')
          .isMongoId()
          .withMessage('Invalid contact ID format'),
        validatorMiddleware,
      ];
      exports.updateOnecontactValidator = [
        check('id')
          .notEmpty()
          .withMessage('ID contact requis')
          .isLength({ min: 24, max: 24 })
          .withMessage('Longueur ID contact invalide (doit contenir 24 caractères)')
          .isMongoId()
          .withMessage('Format ID contact invalide'),
        check('type')
          .optional()
          .isLength({ min: 3 })
          .withMessage('type must contain at least 3 characters')
          .custom((value, { req }) => {
            if (!req.body.type) {
              throw new Error('type requis');
            }
            return true;
          }),
        check('contact')
          .optional()
          .isLength({ min: 3 })
          .withMessage('contact must contain at least 3 characters')
          .custom((value, { req }) => {
            if (!req.body.contact) {
              throw new Error('contact requis');
            }
            return true;
          }),
        
        
        validatorMiddleware,
      ];
      exports.deleteOnecontactValidator = [
        check('id')
          .notEmpty()
          .withMessage('contact ID required')
          .isLength({ min: 24, max: 24 })
          .withMessage('Invalid contact ID length (should be 24 characters)')
          .isMongoId()
          .withMessage('Invalid contact ID format'),
        validatorMiddleware,
      ];
      
    module.exports = {
        createcontactValidator: exports.createcontactValidator,
        getOnecontactValidator :exports.getOnecontactValidator,
        updateOnecontactValidator :exports.updateOnecontactValidator,
        deleteOnecontactValidator:exports.deleteOnecontactValidator,
    };