const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
    type :{
        type: String,
        required: true,
    },
    contact :{
        type: String,
        required: true,
    }, 
    responsables:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "responsable"
    }],
   
    
    
},
    { timestamps: true });

const contact = mongoose.model('contact', contactSchema);

module.exports = contact;
