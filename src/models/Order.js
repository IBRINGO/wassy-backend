const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  merchant: { type: mongoose.Schema.Types.ObjectId, ref: 'Merchant', required: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
      productPrice: { type: Number, required: true },
      quantity: { type: Number, default: 1 }
    }
  ],
  total: { type: Number, required: true },
  deliveryFee: { type: Number, default: 0 },
  clientLocation: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  },
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'delivered', 'canceled'], default: 'pending' }, // 0: pending, 1: accepted, 2: delivered, 3: canceled
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  ship_date: { type: Date, default: Date.now },
  delivery_date: { type: Date },
  date: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
