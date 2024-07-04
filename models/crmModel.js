const mongoose = require('mongoose');

const crmSchema = new mongoose.Schema({
    Type: {
        type: String,
        enum: ["event", "planification"],
        default: "event",
        required: true,
    },
    users: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }],
    client: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Client",
        required: true,
    }],
    evenements: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Evenement",
        required: true,
    }],
    date: {
        type: Date,
        required: false,
    },
    avancement: {
        type: Number,
        required: false,
    }
}, { timestamps: true });

const Crm = mongoose.model('Crm', crmSchema);

module.exports = Crm;
