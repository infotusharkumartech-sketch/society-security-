const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  purpose: { type: String, required: true },
  hostFlat: { type: String, required: true }, // E.g., A-104
  hostResident: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident' },
  numberOfVisitors: { type: Number, default: 1 },
  vehicleNumber: { type: String },
  status: { 
    type: String, 
    enum: ['Pre-Approved', 'Checked-In', 'Checked-Out', 'Denied'],
    default: 'Checked-In'
  },
  entryTime: { type: Date },
  exitTime: { type: Date },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Guard or Resident
}, { timestamps: true });

module.exports = mongoose.model('Visitor', visitorSchema);