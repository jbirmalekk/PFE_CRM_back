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
        type: String,
        required: true,
    },
    dateFin: {
        type: String,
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
