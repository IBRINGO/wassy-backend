const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: { type: String, required: true },
  productDescription: { type: String, required: false },
  productPrice: { type: Number, required: true },
  productImage: { type: String }, // URL
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  merchant: { type: mongoose.Schema.Types.ObjectId, ref: 'Merchant', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
