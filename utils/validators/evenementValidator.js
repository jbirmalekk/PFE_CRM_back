const { check } = require('express-validator');
const validatorMiddleware = require('../../middlewares/validatorMiddleware');

exports.createEvenementValidator = [
    check('designationEv')
        .notEmpty()
        .withMessage('Designation required')
        .isLength({ min: 3 })
        .withMessage('Designation must contain at least 3 characters'),
    check('descriptionEv')
        .notEmpty()
        .withMessage('Description required')
        .isLength({ min: 3 })
        .withMessage('Description must contain at least 3 characters'),
    check('dateDebut')
        .notEmpty()
        .withMessage('Date de debut required'),
    check('heureDebut')
        .notEmpty()
        .withMessage('Heure de debut required'),
    check('dateFin')
        .notEmpty()
        .withMessage('Date de fin required'),
    check('heureFin')
        .notEmpty()
        .withMessage('Heure de fin required'),
    validatorMiddleware,
];

exports.getOneEvenementValidator = [
    check('id')
        .notEmpty()
        .withMessage('Event ID required')
        .isLength({ min: 24, max: 24 })
        .withMessage('Invalid Event ID length (should be 24 characters)')
        .isMongoId()
        .withMessage('Invalid Event ID format'),
    validatorMiddleware,
];

exports.updateOneEvenementValidator = [
    check('id')
        .notEmpty()
        .withMessage('ID Evenement requis')
        .isLength({ min: 24, max: 24 })
        .withMessage('Longueur ID Evenement invalide (doit contenir 24 caractères)')
        .isMongoId()
        .withMessage('Format ID Evenement invalide'),
    check('designationEv')
        .optional()
        .isLength({ min: 3 })
        .withMessage('Designation must contain at least 3 characters')
        .custom((value, { req }) => {
            if (!req.body.designationEv) {
                throw new Error('Designation requis');
            }
            return true;
        }),
    check('descriptionEv')
        .optional()
        .isLength({ min: 3 })
        .withMessage('Description must contain at least 3 characters')
        .custom((value, { req }) => {
            if (!req.body.descriptionEv) {
                throw new Error('Description requis');
            }
            return true;
        }),
    check('dateDebut')
        .optional()
        .notEmpty()
        .withMessage('Date de debut required'),
    check('heureDebut')
        .optional()
        .notEmpty()
        .withMessage('Heure de debut required'),
    check('dateFin')
        .optional()
        .notEmpty()
        .withMessage('Date de fin required'),
    check('heureFin')
        .optional()
        .notEmpty()
        .withMessage('Heure de fin required'),
    validatorMiddleware,
];

exports.deleteOneEvenementValidator = [
    check('id')
        .notEmpty()
        .withMessage('Event ID required')
        .isLength({ min: 24, max: 24 })
        .withMessage('Invalid Event ID length (should be 24 characters)')
        .isMongoId()
        .withMessage('Invalid Event ID format'),
    validatorMiddleware,
];

module.exports = {
    createEvenementValidator: exports.createEvenementValidator,
    getOneEvenementValidator: exports.getOneEvenementValidator,
    updateOneEvenementValidator: exports.updateOneEvenementValidator,
    deleteOneEvenementValidator: exports.deleteOneEvenementValidator,
};