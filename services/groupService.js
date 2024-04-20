const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Group = require('../models/groupModel');
const { label } = require('@hapi/joi/lib/base');


// @desc    creategroup
// @route   post /api/auth/createGroup
// @access  Public
exports.createGroup = asyncHandler(async (req, res, next) => {
    try {
      
      const group = await Group.create({
        label: req.body.label,
      });
      res.status(201).json({ data: group });
    } catch (error) {
      // Pass the error to the error-handling middleware
      next(error);
    }
  });
  
exports.getGroups = asyncHandler(async (req, res, next) => {
    try {
        // Your logic to fetch groups from the database
        // For example:
        const groups = await Group.find();
  
        // Send the retrieved groups as a JSON response
        res.status(200).json({ data: groups });
    } catch (error) {
        // Handle the error
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});    
exports.getOneGroup = asyncHandler(async (req, res, next) => {
    try {
        // Get the user ID from the request parameters
        const groupId = req.params.id;
  
        // Validate that the GroupId is a valid MongoDB ObjectId
        if (!groupId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid Group ID' });
        }
  
        // Fetch the Group by ID
        const group = await Group.findById(groupId);
  
        // Check if the Group exists
        if (!group) {
          return res.status(404).json({ error: 'Group not found' });
        }
  
        // Send the retrieved user as a JSON response
        res.status(200).json({ data: group });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
  });
     

exports.updateOneGroup = asyncHandler(async (req, res, next) => {
    try {
        // Get the user ID from the request parameters
        const updateOneGroupId = req.params.id;
  
        // Validate that the userId is a valid MongoDB ObjectId
        if (!updateOneGroupId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid updateOneGroup ID' });
        }
  
        // Extract the fields to be updated from the request body
        const updateData = {
          label: req.body.label,
          position: req.body.position,
        };
  
       
  
        // Log the update data
        console.log('Update Data:', updateData);
  
        // Use Mongoose's findOneAndUpdate method to update the user
        const updateOneGroup = await Group.findOneAndUpdate(
          { _id: updateOneGroupId },
          { $set: updateData },
          { new: true } // Returns the modified document
        );
  
        // Log the result of the update operation
        console.log('Update Result:', updateOneGroup);
  
        // Check if the user was found and updated
        if (updateOneGroup) {
          // Send the updated user as a JSON response
          res.status(200).json({ data: updateOneGroup});
        } else {
          // Handle the case where the user was not found or not modified
          res.status(404).json({ error: 'User not found or not modified of group' });
        }
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
    });
  
                  

exports.deleteOneGroup = asyncHandler(async (req, res, next) => {
    try {
        // Get the group ID from the request parameters
        const deleteOneGroupId = req.params.id;
  
        // Validate that the deleteOneGroupId is a valid MongoDB ObjectId
        if (!deleteOneGroupId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid deleteOneGroup ID' });
        }
  
        // Use Mongoose's deleteOne method to delete the group
        const result = await Group.deleteOne({ _id: deleteOneGroupId });
  
        // Check if the group was found and deleted
        if (result.deletedCount > 0) {
            // Send a success message as a JSON response
            res.status(200).json({ message: 'Group deleted successfully' });
        } else {
            // Handle the case where the group was not found or not deleted
            res.status(404).json({ error: 'Group not found or not deleted' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

    
