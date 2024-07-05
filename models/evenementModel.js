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
    delai: {
        type: String,
        required: true,
    },
    avancement: {
        type: Number,  
        required: true,
          
    },//number o pourcentage tetkteb wahdha
    order: {
        type: Number,  
        required: true,
    },
    crm: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Crm",
        required: true,
    }],
   
 
    
},
    { timestamps: true });

const evenement = mongoose.model('evenement', evenementSchema);

module.exports = evenement;
