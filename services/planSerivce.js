const asyncHandler = require('express-async-handler');
const mongoose = require('mongoose');
const Plan = require('../models/crmModel');
const Client = require('../models/clientModel'); 
const Event = require('../models/evenementModel'); 

// Create a new plan
exports.createPlan = asyncHandler(async (req, res) => {
  try {
    const { startDate, endDate, startTime, endTime, description, type, meet, address, clientIds, userIds, eventIds } = req.body;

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

exports.getAllPlans = asyncHandler(async (req, res, next) => {
  try {
      const plan = await Plan.find().populate([
          { path: 'client', model: 'Client' },
          { path: 'users', model: 'User' },
          { path: 'evenements', model: 'evenement' }
      ]);

      if (!plan) {
          return next(new ApiError('Aucun enregistrement planification trouvé', 404));
      }

      res.status(200).json({
          status: 'success',
          data: plan
      });

      console.log('Tous les enregistrements planification récupérés avec succès');
  } catch (error) {
      console.error('Erreur lors de la récupération des enregistrements planification:', error);
      next(new ApiError('Erreur lors de la récupération des enregistrements planification', 500));
  }
});



