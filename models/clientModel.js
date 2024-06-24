const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    nom :{
        type: String,
        required: true,
    },
    prenom :{
        type: String,
        required: true,
    }, 
    adresse :{
        type: String,
        required: true,
    }, 
    email :{
        type: String,
        required: true,
        unique: true,
    }, 
    telephone :{
        type: String,
        required: true,
    },
    entreprise :{
        type: String,
        required: true,
    },
    // responsables:[{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: "responsable"
    // }],
 

},
    { timestamps: true });

const Client = mongoose.model('Client', clientSchema);

module.exports = Client;
