const express = require('express');
const router = express.Router();
const categorie = require('../models/categorieModel');
router.use(express.urlencoded({ extended: true }));
const {
    createPermissionValidator,
    deleteOnePermissionValidator,
    updateOnePermissionValidator,
    getOnePermissionValidator,
    
    
} = require('../utils/validators/permissionValidator');
const {
    getPermissions,
    getOnePermission,
    createPermission, 
    updateOnePermission,
    deleteOnePermission,
    linkPermissionWithGroup,
    
    


} = require('../services/permissionService');

// Routes for creating a permission and getting all permissions
router.route('/createPermission').post(createPermissionValidator,createPermission);
router.route('/getPermissions').get(getPermissions);
router.post('/link-permission-group', async (req, res) => {
    const { groupId, permissionId } = req.body;

    try {
        // Appel de la fonction pour associer la permission avec le groupe
        const updatedPermission = await linkPermissionWithGroup(permissionId, groupId);
        
        // Répondre avec la permission mise à jour
        res.status(200).json({ data: updatedPermission });
    } catch (error) {
        // Gérer les erreurs
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});



 router.route('/:id').get(getOnePermissionValidator, getOnePermission);
 router.route('/updateOnePermission/:id').put(updateOnePermissionValidator, updateOnePermission);
 router.route('/deleteOnePermission/:id').delete(deleteOnePermissionValidator, deleteOnePermission);

module.exports = router;
