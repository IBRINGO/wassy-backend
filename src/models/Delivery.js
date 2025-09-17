const mongoose = require('mongoose');

const deliverySchema = new mongoose.Schema({
  order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
  livreur: { type: mongoose.Schema.Types.ObjectId, ref: 'Livreur', required: true },
  status: { type: String, enum: ['assigned', 'on_the_way', 'delivered'], default: 'assigned' },
  ship_date: { type: Date, default: Date.now }, //date de livraison prévu defini par le livreur
  delivery_date: { type: Date }, //date de livraison reelle defini par le livreur
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Delivery', deliverySchema);
