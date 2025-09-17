const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  categoryName: { type: String, required: true },
  categoryDescription: { type: String, required: false },
  categoryImage: { type: String, required: false } // URL de l'image
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);
