const express = require('express');
const router = express.Router();

<<<<<<< HEAD

=======
const {
   
  
}= require('../utils/validators/planValidator');
>>>>>>> 7079a6b951854fbf4280a5e43f5cf0120fde395b

const {
    createPlan,
    getAllPlans,
<<<<<<< HEAD
    
}= require('../services/planService');

// Routes pour les plan
router.route('/').get( getAllPlans);
router.route('/createPlan').post(createPlan );



module.exports = router;
=======



}= require('../services/planSerivce');

// Routes pour les plan
router.route('/').get( getAllPlans);
//router.get('/clients', getAllClientsWithDetails);
//router.route('/:id').get(getOneClientValidator, getClientById);
router.route('/createPlan').post(createPlan );
//router.route('/updateClient/:id').put(updateOneClientValidator,updateClient);
//router.route('/deleteClient/:id').delete( deleteOneClientValidator,deleteClient);


module.exports = router;
>>>>>>> 7079a6b951854fbf4280a5e43f5cf0120fde395b
