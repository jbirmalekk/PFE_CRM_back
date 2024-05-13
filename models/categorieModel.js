const mongoose = require('mongoose');

const categorieSchema = new mongoose.Schema({
    Nom :{
        type: String,
        required: true,
    },
   // permissions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Permission' }] 
   
 
    
},
    { timestamps: true });

const Categorie = mongoose.model('Categorie', categorieSchema);

module.exports = Categorie;
