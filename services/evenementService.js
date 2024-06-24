const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/apiError');
const evenement = require('../models/evenementModel');

exports.createEvenement = asyncHandler(async (req, res, next) => {
    try {
        const evenements = await evenement.create({
            designationEv: req.body.designationEv,
            descriptionEv: req.body.descriptionEv,
            dateDebut: req.body.dateDebut,
            heureDebut: req.body.heureDebut,
            dateFin: req.body.dateFin,
            heureFin: req.body.heureFin
        });
        res.status(201).json({ data: evenements });
    } catch (error) {
        next(error);
    }
});


exports.getEvenements = asyncHandler(async (req, res) => {
    try {
        const evenements = await evenement.find();
        res.status(200).json({ data: evenements });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

    
exports.getEvenementById = asyncHandler(async (req, res) => {
    try {
        const evenementId = req.params.id;

        if (!evenementId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid evenement ID' });
        }

        const evenements = await evenement.findById(evenementId);

        if (!evenement) {
            return res.status(404).json({ error: 'Evenement not found' });
        }

        res.status(200).json({ data: evenements });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

exports.updateEvenement = asyncHandler(async (req, res) => {
    try {
        const evenementId = req.params.id;

        if (!evenementId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid evenement ID' });
        }

        const updateData = {
            designationEv: req.body.designationEv,
            descriptionEv: req.body.descriptionEv,
            dateDebut: req.body.dateDebut,
            heureDebut: req.body.heureDebut,
            dateFin: req.body.dateFin,
            heureFin: req.body.heureFin
        };

        console.log('Update Data:', updateData);

        const updateEvenement = await evenement.findOneAndUpdate(
            { _id: evenementId },
            { $set: updateData },
            { new: true }
        );

        console.log('Update Result:', updateEvenement);

        if (updateEvenement) {
            res.status(200).json({ data: updateEvenement });
        } else {
            res.status(404).json({ error: 'Evenement not found or not modified' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

exports.deleteEvenement = asyncHandler(async (req, res) => {
    try {
        const evenementId = req.params.id;

        if (!evenementId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid evenement ID' });
        }

        const result = await evenement.deleteOne({ _id: evenementId });

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'Evenement not found' });
        }

        res.status(200).json({ message: 'Evenement deleted', data: { _id: evenementId } });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});
