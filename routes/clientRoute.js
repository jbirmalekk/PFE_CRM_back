const express = require('express');
const router = express.Router();

const {
    createClientValidator,
    getOneClientValidator,
    updateOneClientValidator,
    deleteOneClientValidator,
}= require('../utils/validators/clientValidator');

const {
    getAllClients,
    getClientById,
    createClient,
    updateClient,
    deleteClient,
    



}= require('../services/clientService');

// Routes pour les clients
router.route('/').get( getAllClients);
router.route('/:id').get(getOneClientValidator, getClientById);
router.route('/createClient').post(createClientValidator,createClient);
router.route('/updateClient/:id').put(updateOneClientValidator,updateClient);
router.route('/deleteClient/:id').delete( deleteOneClientValidator,deleteClient);


module.exports = router;
