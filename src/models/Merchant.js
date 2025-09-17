const mongoose = require('mongoose');

const merchantSchema = new mongoose.Schema({
  merchantName: { type: String, required: true },
  merchantDescription: { type: String, required: false },
  merchantAdresse: { type: String, required: true },
  merchantImage: { type: String }, // URL
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Merchant', merchantSchema);
