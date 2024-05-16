const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
    label: {
        type: String,
        required: true,
    },
 
   
    // categories: [{
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'Categorie'
    //   }],
    permissions: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Permission'
  }]
    
}, { timestamps: true });

const Groupe = mongoose.model('Groupe', groupSchema);

module.exports = Groupe;
