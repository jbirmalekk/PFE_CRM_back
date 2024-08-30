const express = require('express');
const router = express.Router();



const {
    createPlan,
    getAllPlans,
    updatePlan,
    getPlanById,
    deletePlan,
    
}= require('../services/planService');

// Routes pour les plan
router.route('/').get( getAllPlans);
router.route('/createPlan').post(createPlan );
router.route('/updatePlan/:id').put(updatePlan );
router.route('/:id').get( getPlanById);
router.route('/deletePlan/:id').delete(deletePlan );



module.exports = router;