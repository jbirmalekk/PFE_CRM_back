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
    },
    startDate: {
        type: Date,
        required: false,
    },
    endDate: {
        type: Date,
        required: false,
    },
    startTime: {
        type: String,
        required: false,
    },
    endTime: {
        type: String,
        required: false,
    },
    description: {
        type: String,
        required: false,
    },
    type: { 
        type: String, 
        enum: ['meet', 'address'],
        required: false 
    }, 
    meet: {
        type: String,
        required: function () {
            return this.type === 'meet';
        },
    },
    address: {
        type: String,
        required: function () {
            return this.type === 'sur site';
        },
    },
    // meet: { type: String ,required: false },
    // address: { type: String ,required: false },
}, { timestamps: true });

const Crm = mongoose.model('Crm', crmSchema);

module.exports = Crm;
