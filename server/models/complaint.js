const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  resident: { type: mongoose.Schema.Types.ObjectId, ref: 'Resident', required: true },
  category: { 
    type: String, 
    enum: ['Water', 'Electricity', 'Lift', 'Parking', 'Security', 'Maintenance'],
    required: true 
  },
  description: { type: String, required: true },
  status: { type: String, enum: ['Open', 'In Progress', 'Resolved'], default: 'Open' },
  assignedTo: { type: String }, // Staff name or ID
  resolutionRemarks: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);