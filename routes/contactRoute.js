const express = require('express');
const router = express.Router();


router.use(express.urlencoded({ extended: true }));
const {
    createcontactValidator,
    getOnecontactValidator,
    updateOnecontactValidator,
    deleteOnecontactValidator,
    
} = require('../utils/validators/contactValidator');
const {
    createcontact,
    getcontacts,
    getcontactById,
    updatecontact,
    deletecontact,
   
    


} = require('../services/contactService');

// Routes for creating a permission and getting all permissions
router.route('/createcontact').post(createcontactValidator,createcontact);
router.route('/').get( getcontacts);
router.route('/:id').get(getOnecontactValidator , getcontactById);
router.route('/updatecontact/:id').put(updateOnecontactValidator,updatecontact);
router.route('/deletecontact/:id').delete( deleteOnecontactValidator,deletecontact);





module.exports = router;