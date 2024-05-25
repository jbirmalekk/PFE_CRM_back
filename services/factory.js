// factory.js
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');
const Groupe = require('../models/groupModel');
const Permissions = require('../models/permissionModel');
const User = require('../models/userModel');

const Group = require('../models/groupModel');
const permissions = require('../models/permissionModel');
const categories =require('../models/categorieModel');


exports.createOne = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      const { firstname, lastname, email, password, position, groupId } = req.body;


     
      if (!groupId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid group ID' });
      // Validate required fields
      if (!firstname || !lastname || !email || !password || !position || !groupId) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const group = await Group.findById(groupId)
        .populate({
          path: 'categories',
          populate: {
            path: 'permissions'
          }
        })
        .populate('permissions');

      if (!group) {
        return res.status(404).json({ error: 'Group not found' });

      }
  
     

      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create the user using the provided details
      const newUser = await Model.create({
        firstname,
        lastname,
        email,
        password: hashedPassword,
        position,
        groupes: groupId,
      });
      await newUser.save();
       
      const populatedUser = await newUser.populate('groupes');
      
      // Respond with the newly created user data including group info
      res.status(201).json({

        message: 'User created and added to group',
        user: populatedUser,
        

        data: {
          _id: newUser._id,
          firstname: newUser.firstname,
          lastname: newUser.lastname,
          email: newUser.email,
          position: newUser.position,
          groups: {
            _id: group._id,
            label: group.label,
            categories: group.categories,
            permissions: group.permissions
          },
          createdAt: newUser.createdAt,
          updatedAt: newUser.updatedAt
        }

      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });

exports.getAll = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      // Fetch all documents from the MongoDB collection
      const users = await Model.find().populate('groupes');

      // Send the retrieved documents as a JSON response
      res.status(200).json({ data: users });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
});



exports.getOne = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      const userId = req.params.id;

      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      const user = await Model.findById(userId)
        .populate({
          path: 'groupId',
          populate: [
            {
              path: 'categories',
              populate: {
                path: 'permissions'
              }
            },
            {
              path: 'permissions'
            }
          ]
        });

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      res.status(200).json({ data: user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });


exports.updateOne = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      // Get the user ID from the request parameters
      const userId = req.params.id;

      // Validate that the userId is a valid MongoDB ObjectId
      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      // Extract the fields to be updated from the request body
      const updateData = {
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        email: req.body.email,
        position: req.body.position,
        
        
      };

      // Check if the password field is present in the request body
      if (req.body.password) {
        // Hash the password using bcrypt
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        // Add the hashed password to the update data
        updateData.password = hashedPassword;
      }

      if (req.body.groupId) {
        updateData.groupes = [req.body.groupId];
      }

      // Log the update data
      console.log('Update Data:', updateData);

      // Use Mongoose's findOneAndUpdate method to update the user
      const updatedUser = await User.findByIdAndUpdate(
        userId, 
        updateData,
        { new: true }
      ).populate('groupes');

      // Log the result of the update operation
      console.log('Update Result:', updatedUser);

      // Check if the user was found and updated
      if (updatedUser) {
        // Send the updated user as a JSON response
        res.status(200).json({ data: updatedUser });
      } else {
        // Handle the case where the user was not found or not modified
        res.status(404).json({ error: 'User not found or not modified' });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
});



exports.deleteOne = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      // Get the user ID from the request parameters
      const userId = req.params.id;

      // Validate that the userId is a valid MongoDB ObjectId
      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      // Use Mongoose's deleteOne method to delete the user
      const result = await Model.deleteOne({ _id: userId });

      // Check if the user was found and deleted
      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Send the deleted user as a JSON response
      res.status(200).json({ message: 'User deleted',data: { _id: userId } });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
  
  exports.getUserByIdWithGroupsAndPermissions = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      // Get the user ID from the request parameters
      const userId = req.params.id;
      console.log('userId', userId)
      // Validate that the userId is a valid MongoDB ObjectId
      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      // Fetch the user by ID using the provided Model and populate groups with permissions
      const user = await Model.findById(userId)
        .populate({
          path: 'groups',
          populate: {
            path: 'permissions'
          }
        });

      // Check if the user exists
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      // Send the retrieved user as a JSON response
      res.status(200).json({ data: user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });