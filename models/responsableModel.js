const mongoose = require('mongoose');

const responsableSchema = new mongoose.Schema({
    nom :{
        type: String,
        required: true,
    },
    prenom :{
        type: String,
        required: true,
    }, 
    fonction :{
        type: String,
        required: true,
    }, 
    
    contactid: { type: mongoose.Schema.Types.ObjectId, ref: 'contact', required: true }
    
},
    { timestamps: true });

const responsable = mongoose.model('responsable', responsableSchema);

module.exports = responsable;
