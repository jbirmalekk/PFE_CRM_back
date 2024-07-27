const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');
const Plan = require('../models/crmModel');
const Client = require('../models/clientModel'); 
const Event = require('../models/evenementModel'); 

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
  
      res.status(201).json({
        message: 'Plan created successfully',
        data: plan,
      });
    } catch (error) {
      console.error('Error creating plan:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  });
//where type planifi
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
  
  


