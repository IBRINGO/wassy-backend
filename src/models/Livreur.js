const mongoose = require('mongoose');

const livreurSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  address: { type: String, required: true },
  organisation: { type: String },
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'active', 'inactive'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Livreur', livreurSchema);
