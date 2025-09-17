const Order = require('../models/Order');


exports.create = async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json({
      ok:true,
      message: 'Commande enregistrée avec succès',
      order:order
    });
  } catch (err) {
    res.status(400).json({
      ok:false,
      error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'nom prenom phone')
      .populate('merchant', 'merchantName merchantAdresse')
      .populate('items.product', 'productName productPrice');
    res.json(orders.map(order => ({
      _id: order._id,
      user: order.user,
      merchant: order.merchant,
      products: order.items,
      price: order.total,
      deliveryFee: order.deliveryFee,
      clientLocation: order.clientLocation,
      status: order.status,
      paymentStatus: order.paymentStatus,
      ship_date: order.ship_date,
      delivery_date: order.delivery_date,
      date: order.date,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user')
      .populate('merchant', 'merchantName merchantAdresse')
      .populate('items.product', 'productName productPrice');
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' });
    res.json(order.map(order => ({
      _id: order._id,
      user: order.user,
      merchant: order.merchant,
      products: order.items,
      price: order.total,
      deliveryFee: order.deliveryFee,
      clientLocation: order.clientLocation,
      status: order.status,
      paymentStatus: order.paymentStatus,
      ship_date: order.ship_date,
      delivery_date: order.delivery_date,
      date: order.date,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' });
    res.json({ message: 'Commande supprimée avec succès' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePaymentStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { paymentStatus: req.body.paymentStatus }, { new: true });
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateDeliveryDate = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { delivery_date: req.body.delivery_date }, { new: true });
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateShipDate = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { ship_date: req.body.ship_date }, { new: true });
    if (!order) return res.status(404).json({ message: 'Commande non trouvée' });
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getOrdersByUser = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.id })
      .populate('merchant', 'merchantName merchantAdresse')
      .populate('items.product', 'productName productPrice');
    res.json(orders.map(order => ({
      _id: order._id,
      user: order.user,
      merchant: order.merchant,
      products: order.items,
      price: order.total,
      deliveryFee: order.deliveryFee,
      clientLocation: order.clientLocation,
      status: order.status,
      paymentStatus: order.paymentStatus,
      ship_date: order.ship_date,
      delivery_date: order.delivery_date,
      date: order.date,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getOrdersByStatus = async (req, res) => {
  try {
    const orders = await Order.find({ status: req.params.status })
      .populate('merchant', 'merchantName merchantAdresse')
      .populate('items.product', 'productName productPrice');
    res.json(orders.map(order => ({
      ok: true,
      _id: order._id,
      user: order.user,
      merchant: order.merchant,
      products: order.items,
      price: order.total,
      deliveryFee: order.deliveryFee,
      clientLocation: order.clientLocation,
      status: order.status,
      paymentStatus: order.paymentStatus,
      ship_date: order.ship_date,
      delivery_date: order.delivery_date,
      date: order.date,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};