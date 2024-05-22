const express = require('express');
const router = express.Router();


router.use(express.urlencoded({ extended: true }));
const {
    createResponsableValidator,
    getOneResValidator ,
    updateOneResValidator,
    deleteOneResValidator,
    
} = require('../utils/validators/responsableValidator');
const {
    createresponsable,
    getresponsbles,
    getResponsableById,
    updateResponsable,
    deleteResponsable,
    


} = require('../services/responsableService');

// Routes for creating a permission and getting all permissions
router.route('/createresponsable').post(createResponsableValidator,createresponsable);
router.route('/').get( getresponsbles);
router.route('/:id').get(getOneResValidator , getResponsableById);
router.route('/updateResponsable/:id').put(updateOneResValidator,updateResponsable);
router.route('/deleteResponsable/:id').delete( deleteOneResValidator,deleteResponsable);





module.exports = router;