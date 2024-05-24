const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
    label: {
        type: String,
        required: true,
    },
 
   
   
    permissions: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Permission'
  }],
  categories:[{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Categorie"
}],

    
}, { timestamps: true });

const Groupe = mongoose.model('Groupe', groupSchema);

module.exports = Groupe;
