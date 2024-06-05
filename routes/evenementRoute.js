const express = require('express');
const router = express.Router();


router.use(express.urlencoded({ extended: true }));
const {
    createEvenementValidator,
    getOneEvenementValidator,
    updateOneEvenementValidator,
    deleteOneEvenementValidator,
    
} = require('../utils/validators/evenementValidator');
const {
    createEvenement,
    getEvenements,
    getEvenementById,
    updateEvenement,
    deleteEvenement,
    


} = require('../services/evenementService');

// Routes for creating a permission and getting all permissions
router.route('/createevenement').post(createEvenementValidator,createEvenement);
router.route('/').get( getEvenements);
router.route('/:id').get(getOneEvenementValidator , getEvenementById);
router.route('/updateevenement/:id').put(updateOneEvenementValidator,updateEvenement);
router.route('/deleteevenement/:id').delete( deleteOneEvenementValidator,deleteEvenement);





module.exports = router;