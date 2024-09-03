const express = require('express');
const router = express.Router();


router.use(express.urlencoded({ extended: true }));

const {
    createCrm,
    getAllCrm,
    deleteCrm,

} = require('../services/crmService');

// Routes for creating a permission and getting all permissions
router.route('/createCrm').post(createCrm);
router.route('/').get( getAllCrm);
router.route('/').delete( deleteCrm);
// router.route('/:id').get(getOnecontactValidator , getcontactById);
// router.route('/updatecontact/:id').put(updateOnecontactValidator,updatecontact);
// router.route('/deletecontact/:id').delete( deleteOnecontactValidator,deletecontact);





module.exports = router;