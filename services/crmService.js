const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const Crm = require('../models/crmModel');
const Client = require('../models/clientModel');
const User = require('../models/userModel');
const Evenement = require('../models/evenementModel'); 

// Exemple de fonction pour calculer l'avancement
function calculateAvancement() {
    // Remplacez par votre logique de calcul de l'avancement
    return 50; // Par exemple, une valeur fixe
}

exports.createCrm = asyncHandler(async (req, res, next) => {
    try {
        const { clientIds, eventIds, userIds, date } = req.body;

        if (!Array.isArray(clientIds) || !Array.isArray(eventIds) || !Array.isArray(userIds) || !date) {
            return next(new ApiError('Tous les champs sont requis et doivent être des tableaux', 400));
        }

        const avancement = calculateAvancement(); // Remplacez par votre logique de calcul de l'avancement

        const newCrm = new Crm({
            Type: "event", // ou "planification" selon votre logique
            users: userIds,
            client: clientIds,
            evenements: eventIds,
            date: new Date(date),
            avancement: avancement
        });

        await newCrm.save();

        const populatedCrm = await Crm.findById(newCrm._id).populate([
            { path: 'client', model: 'Client' },
            { path: 'users', model: 'User' },
            { path: 'evenements', model: 'evenement' }
        ]);

        res.status(201).json({
            status: 'success',
            data: populatedCrm
        });

        console.log('Enregistrement CRM ajouté avec succès:', populatedCrm);
    } catch (error) {
        next(new ApiError('Erreur lors de l\'ajout de l\'enregistrement CRM', 500));
    }
});


exports.getAllCrm = asyncHandler(async (req, res, next) => {
    try {
        const crm = await Crm.find().populate([
            { path: 'client', model: 'Client' },
            { path: 'users', model: 'User' },
            { path: 'evenements', model: 'evenement' }
        ]);

        if (!crm) {
            return next(new ApiError('Aucun enregistrement CRM trouvé', 404));
        }

        res.status(200).json({
            status: 'success',
            data: crm
        });

        console.log('Tous les enregistrements CRM récupérés avec succès');
    } catch (error) {
        console.error('Erreur lors de la récupération des enregistrements CRM:', error);
        next(new ApiError('Erreur lors de la récupération des enregistrements CRM', 500));
    }
});
