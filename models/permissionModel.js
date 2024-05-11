const mongoose = require('mongoose');

const permissionSchema = new mongoose.Schema({
    designation: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
       
    },
    active: {
        type: Boolean,
        default: true,
        required: false,
    },

    groupes:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Groupe"
    }],
    categorie:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "categorie"
    }]
   

}, { timestamps: true });

const Permission = mongoose.model('Permission', permissionSchema);

module.exports = Permission;
