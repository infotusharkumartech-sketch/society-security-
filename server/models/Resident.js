const mongoose = require('mongoose');

const residentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  flatNumber: { type: String, required: true },
  block: { type: String, required: true },
  familyMembers: [{
    name: String,
    age: Number,
    relation: String
  }],
  vehicles: [{
    vehicleNumber: String,
    vehicleType: { type: String, enum: ['2-Wheeler', '4-Wheeler'] },
    parkingSlot: String
  }]
}, { timestamps: true });

module.exports = mongoose.model('Resident', residentSchema);