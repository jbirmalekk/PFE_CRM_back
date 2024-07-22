const express = require('express');
const router = express.Router();

const {
   
  
}= require('../utils/validators/planValidator');

const {
    createPlan,
    getAllPlans,



}= require('../services/planSerivce');

// Routes pour les plan
router.route('/').get( getAllPlans);
//router.get('/clients', getAllClientsWithDetails);
//router.route('/:id').get(getOneClientValidator, getClientById);
router.route('/createPlan').post(createPlan );
//router.route('/updateClient/:id').put(updateOneClientValidator,updateClient);
//router.route('/deleteClient/:id').delete( deleteOneClientValidator,deleteClient);


module.exports = router;
