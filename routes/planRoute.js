const express = require('express');
const router = express.Router();



const {
    createPlan,
    getAllPlans,
    
}= require('../services/planService');

// Routes pour les plan
router.route('/').get( getAllPlans);
router.route('/createPlan').post(createPlan );



module.exports = router;