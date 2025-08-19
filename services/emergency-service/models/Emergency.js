const mongoose = require('mongoose');

const emergencySchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  phone: { type: String, required: true },
  symptoms: { type: String, required: true },
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String },
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  recommendedDept: { type: String },
  status: {
    type: String,
    enum: ['created', 'triaged', 'ambulance_assigned', 'enroute', 'arrived_hospital', 'closed'],
    default: 'created',
  },
  hospitalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital' },
  ambulanceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ambulance' },
  timeline: [{
    at: { type: Date, default: Date.now },
    by: { type: String },
    note: { type: String },
    status: { type: String },
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Emergency', emergencySchema);