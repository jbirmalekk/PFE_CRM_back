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
    client:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Client"
    }],
   
    
    
},
    { timestamps: true });

const responsable = mongoose.model('responsable', responsableSchema);

module.exports = responsable;
