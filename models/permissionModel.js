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
    groupes:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Groupe"
    }]
   

}, { timestamps: true });

const Permission = mongoose.model('Permission', permissionSchema);

module.exports = Permission;
