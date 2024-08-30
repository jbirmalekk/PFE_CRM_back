const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');
const Plan = require('../models/crmModel');
const Client = require('../models/clientModel'); 
const Event = require('../models/evenementModel'); 
const User = require('../models/userModel')
const nodemailer = require('nodemailer');
// Create a new plan
exports.createPlan = asyncHandler(async (req, res) => {
    try {
      let { startDate, endDate, startTime, endTime, description, type, meet, address, clientIds, userIds, eventIds } = req.body;
  
      // Extract single date values if they are arrays
      if (Array.isArray(startDate)) {
        startDate = startDate[0].start; // or the appropriate field
      }
      if (Array.isArray(endDate)) {
        endDate = endDate[0].end; // or the appropriate field
      }
  
      // Validate the type and required fields
      if (type === 'meet' && !meet) {
        return res.status(400).json({ error: 'Meet link is required for type "meet"' });
      }
      if (type === 'sur site' && !address) {
        return res.status(400).json({ error: 'Address is required for type "sur site"' });
      }
  
      // Validate clientIds, userIds, and eventIds arrays
      if (!Array.isArray(clientIds) || clientIds.some(id => !mongoose.Types.ObjectId.isValid(id))) {
        return res.status(400).json({ error: 'Invalid client ID' });
      }
      if (!Array.isArray(eventIds) || eventIds.some(id => !mongoose.Types.ObjectId.isValid(id))) {
        return res.status(400).json({ error: 'Invalid event ID' });
      }
      if (!Array.isArray(userIds) || userIds.some(id => !mongoose.Types.ObjectId.isValid(id))) {
        return res.status(400).json({ error: 'Invalid user ID' });
      }
  
      // Check if the clients and events exist
      const clients = await Client.find({ _id: { $in: clientIds } });
      if (clients.length !== clientIds.length) {
        return res.status(404).json({ error: 'One or more clients not found' });
      }
      const events = await Event.find({ _id: { $in: eventIds } });
      if (events.length !== eventIds.length) {
        return res.status(404).json({ error: 'One or more events not found' });
      }
  
      // Create the plan
      const plan = new Plan({
        Type: "planification",
        startDate,
        endDate,
        startTime,
        endTime,
        description,
        type,
        meet: type === 'meet' ? meet : null,
        address: type === 'sur site' ? address : null,
        users: userIds,
        client: clientIds,
        evenements: eventIds,
      });
  
       await plan.save();

      
        
         // Fetch emails of users (responsables) and clients
         const users = await User.find({ _id: { $in: userIds } });
         const userEmails = users.map(user => user.email); // User emails
 
         const clientEmails = clients.map(client => client.email); // Client emails
 
         // Combine user and client emails
         const allEmails = [...new Set([...userEmails, ...clientEmails])]; // Remove duplicates if any
 
         // Configuration du transporteur
         const transporter = nodemailer.createTransport({
             host: process.env.EMAIL_HOST,
             port: process.env.EMAIL_PORT,
             auth: {
                 user: process.env.EMAIL_USER,
                 pass: process.env.EMAIL_PASSWORD,
             },
         });
 
         // Send emails to all users and clients
         await Promise.all(allEmails.map(async (email) => {
             const mailOptions = {
                 from: 'Robocare@gmail.com',
                 to: email,
                 subject: 'New Planification Created',
                 text: `Hello,\n\nA new planification has been created.\n\nDetails:\n- Description: ${description}\n- Start Date: ${startDate}\n- End Date: ${endDate}\n- Start Time: ${startTime}\n- End Time: ${endTime}\n- Type: ${type}\n${type === 'meet' ? `- Meet Link: ${meet}\n` : ''}${type === 'sur site' ? `- Address: ${address}\n` : ''}\n\nBest regards,\nYour Company`,
             };
 
             // Send email
             await transporter.sendMail(mailOptions);
             console.log(`Message sent successfully to: ${email}`);
         }));
  
      res.status(201).json({
        message: 'Plan created successfully',
        data: plan,
      });
    } catch (error) {
      console.error('Error creating plan:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
//get all plan
exports.getAllPlans = asyncHandler(async (req, res, next) => {
    try {
      // Fetch only plans with type 'planification'
      const plans = await Plan.find({ Type: 'planification' }).populate([
        { path: 'client', model: 'Client' },
        { path: 'users', model: 'User' },
        { path: 'evenements', model: 'evenement' }
      ]);
  
      res.status(200).json({
        message: 'Plans retrieved successfully',
        data: plans,
      });
    } catch (error) {
      console.error('Error retrieving plans:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });

/// Update an existing plan
exports.updatePlan = asyncHandler(async (req, res) => {
  try {
      const  planId  = req.params.id;

      // Validate the plan ID
      if (!planId.match(/^[0-9a-fA-F]{24}$/)) {
        return res.status(400).json({ error: 'Invalid evenement ID' });
      }

      const updateData = {
        startDate: req.body.startDate,
        endDate: req.body.endDate,
        startTime: req.body.startTime,
        endTime: req.body.endTime,
        description: req.body.description,
        type: req.body.type,
        meet: req.body.meet,
        address: req.body.address,
        clientIds: req.body.clientIds,
        userIds: req.body.userIds,
        eventIds: req.body.eventIds,
      };


      
      // Update the plan
      const updatedPlan = await Plan.findOneAndUpdate(
        { _id: planId },
        { $set: updateData },
        { new: true } // This option returns the modified document rather than the original
      ).populate([
          { path: 'client', model: 'Client' },
          { path: 'users', model: 'User' },
          { path: 'evenements', model: 'evenement' }
      ]);

      console.log('Update Result:', updatedPlan);

        if (updatedPlan) {
            res.status(200).json({ data: updatedPlan });
        } else {
            res.status(404).json({ error: 'Plan not found or not modified' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

exports.getPlanById = asyncHandler(async (req, res) => {
  try {
      const planId = req.params.id;

      if (!planId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid plan ID' });
      }

      const plans = await Plan.findById(planId);

      if (!Plan) {
          return res.status(404).json({ error: 'Plan not found' });
      }

      res.status(200).json({ data: plans });
  } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
  }
});

exports.deletePlan = asyncHandler(async (req, res) => {
  try {
      const planId = req.params.id;

      if (!planId.match(/^[0-9a-fA-F]{24}$/)) {
          return res.status(400).json({ error: 'Invalid evenement ID' });
      }

      const result = await Plan.deleteOne({ _id: planId });

      if (result.deletedCount === 0) {
          return res.status(404).json({ error: 'Plan not found' });
      }

      res.status(200).json({ message: 'Plan deleted', data: { _id: planId } });
  } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal Server Error' });
  }
});
