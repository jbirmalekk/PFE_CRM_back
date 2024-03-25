// factory.js
const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt');
exports.createOne = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      // Ensure that req.body contains the required fields
     //   console.log('req', req)
      const firstname = req.body.firstname;
      const lastname = req.body.lastname;
      const email = req.body.email;
      const password = req.body.password;
      const position = req.body.position;

      // Validate required fields
      if (!firstname || !lastname || !email || !password || !position) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // Create the user using the provided details
      const newUser = await Model.create({
        firstname,
        lastname,
        email,
        password,
        position,
      });

      res.status(201).json({ data: newUser });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
exports.getAll = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      // Fetch all documents from the MongoDB collection
      const allDocuments = await Model.find();

      // Send the retrieved documents as a JSON response
      res.status(200).json({ data: allDocuments });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
});
exports.getOne = (Model) =>
  asyncHandler(async (req, res) => {
    try {
      // Get the user ID from the request parameters
      const userId = req.params.id;

      // Validate that the userId is a valid MongoDB ObjectId
      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }

      // Fetch the user by ID
      const user = await Model.findById(userId);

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

      // Log the update data
      console.log('Update Data:', updateData);

      // Use Mongoose's findOneAndUpdate method to update the user
      const updatedUser = await Model.findOneAndUpdate(
        { _id: userId },
        { $set: updateData },
        { new: true } // Returns the modified document
      );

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
