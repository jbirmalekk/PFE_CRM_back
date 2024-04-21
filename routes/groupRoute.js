const express = require('express');
const router = express.Router();
router.use(express.urlencoded({ extended: true }));
const {
    createGroupValidator,
    deleteOneGroupValidator,
    updateOneGroupValidator,
    getOneGroupValidator,
    
    
} = require('../utils/validators/groupValidator');
const {
    getGroups,
    getOneGroup,
    createGroup, 
    updateOneGroup,
    deleteOneGroup,
    linkGroupWithPermission,


} = require('../services/groupService');

// Routes for creating a group and getting all groups
router.route('/createGroup').post(createGroupValidator,createGroup);
router.route('/getGroups').get(getGroups);
router.post('/link-group-permission', async (req, res) => {
    const { groupId, permissionId } = req.body;

    try {
        const updatedGroup = await linkGroupWithPermission(groupId, permissionId);
        res.status(200).json({ data: updatedGroup });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
// router.route('/:id').get(getOneGroupValidator,getOneGroup);
// router.route('/updateOneGroup/:id').put(updateOneGroupValidator,updateOneGroup);
// router.route('/deleteOneGroup/:id').delete(deleteOneGroupValidator,deleteOneGroup);

module.exports = router;
