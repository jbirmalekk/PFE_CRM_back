const mongoose = require('mongoose');

const evenementSchema = new mongoose.Schema({
    designationEv :{
        type: String,
        required: true,
    },
    descriptionEv :{
        type: String,
        required: true,
    }, 
    dateDebut: {
        type: Date,
        required: true,
    },
    dateFin: {
        type: Date,
        required: true,
    },
    heureDebut: {
        type: String,
        required: true,
    },
    heureFin: {
        type: String,
        required: true,
    }
   
 
    
},
    { timestamps: true });

const evenement = mongoose.model('evenement', evenementSchema);

module.exports = evenement;
