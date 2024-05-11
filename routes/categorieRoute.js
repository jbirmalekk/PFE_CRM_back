const express = require('express');
const router = express.Router();
router.use(express.urlencoded({ extended: true }));

const { categorieValidator ,
    getOnecategorieValidator,
    updateOnecategorieValidator ,
    deleteOnecategorieValidator
    
 } = require('../utils/validators/categorieValidator');
const { createcategorie ,
     getOnecategorie ,
    getcategories ,
    updateOnecategorie ,
    deleteOnecategorie
} = require('../services/categorieService');

router.route('/createcategorie').post(categorieValidator,createcategorie);
router.route('/:id').get(getOnecategorieValidator,getOnecategorie);
router.route('/').get(getcategories);
router.route('/updateOnecategorie/:id').put(updateOnecategorieValidator, updateOnecategorie);
router.route('/deleteOnecategorie/:id').delete(deleteOnecategorieValidator, deleteOnecategorie);

module.exports = router;
