const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  phone: { type: String, unique: true, required: true },
  nom: { type: String, required: true },
  prenom: { type: String, required: true },
  ville: { type: String, required: true },
  type: { type: String, enum: ['Simple', 'Livreur'], required: true },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
