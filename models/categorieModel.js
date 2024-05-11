const mongoose = require('mongoose');

const categorieSchema = new mongoose.Schema({
    Nom :{
        type: String,
        required: true,
    },
    permissions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Permission' }] 
   
 
    
},
      { timestamps: true });

const categorie = mongoose.model('categorie', categorieSchema);

module.exports = categorie;
