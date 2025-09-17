const Delivery = require('../models/Delivery');

exports.create = async (req, res) => {
  try {
    const delivery = await Delivery.create(req.body);
    res.status(201).json(delivery);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const deliveries = await Delivery.find()
      .populate('order', 'price deliveryFee status')
      .populate('livreur', 'address organisation');
    res.json(deliveries.map(delivery => ({
      _id: delivery._id,
      order: delivery.order,
      livreur: delivery.livreur,
      status: delivery.status,
      ship_date: delivery.ship_date,
      delivery_date: delivery.delivery_date,
      paymentStatus: delivery.paymentStatus,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const delivery = await Delivery.findById(req.params.id)
      .populate('order')
      .populate('livreur');
    if (!delivery) return res.status(404).json({ message: 'Livraison non trouvée' });
    res.json(delivery.map(delivery => ({
      _id: delivery._id,
      order: delivery.order,
      livreur: delivery.livreur,
      status: delivery.status,
      ship_date: delivery.ship_date,
      delivery_date: delivery.delivery_date,
      paymentStatus: delivery.paymentStatus,
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!delivery) return res.status(404).json({ message: 'Livraison non trouvée' });
    res.json(delivery.map(delivery => ({
      _id: delivery._id,
      order: delivery.order,
      livreur: delivery.livreur,
      status: delivery.status,
      ship_date: delivery.ship_date,
      delivery_date: delivery.delivery_date,
      paymentStatus: delivery.paymentStatus,
    })));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const delivery = await Delivery.findByIdAndDelete(req.params.id);
    if (!delivery) return res.status(404).json({ message: 'Livraison non trouvée' });
    res.json({ message: 'Livraison supprimée avec succès' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.updateStatus = async (req, res) => {
  try {
    // update status of delivery by livreur id and order id 
    const delivery = await Delivery.findOneAndUpdate({ livreur: req.params.id, order: req.params.order }, { status: req.body.status }, { new: true });
    if (!delivery) return res.status(404).json({ message: 'Livraison non trouvée' });
    res.json({message: 'Livraison mise à jour avec succès', delivery:delivery, ok:true});
  } catch (err) {
    res.status(400).json({ error: err.message, ok:false });
  }
};

exports.updatePaymentStatus = async (req, res) => {
  try {
    // update payment status of delivery by livreur id and order id 
    const delivery = await Delivery.findOneAndUpdate({ livreur: req.params.id, order: req.params.order }, { paymentStatus: req.body.paymentStatus }, { new: true });
    console.log("paymentStatus", req.body.paymentStatus);
    if (!delivery) return res.status(404).json({ message: 'Livraison non trouvée' });
    res.json({message: 'Livraison mise à jour avec succès', delivery:delivery, ok:true});
  } catch (err) {
    res.status(400).json({ error: err.message, ok:false });
  }
};

exports.updateShipDate = async (req, res) => {
  try {
    // update ship date of delivery by livreur id and order id 
    const delivery = await Delivery.findOneAndUpdate({ livreur: req.params.id, order: req.params.order }, { ship_date: req.body.ship_date }, { new: true });
    if (!delivery) return res.status(404).json({ message: 'Livraison non trouvée' });
    res.json({message: 'Livraison mise à jour avec succès', delivery:delivery, ok:true});
  } catch (err) {
    res.status(400).json({ error: err.message, ok:false });
  }
};

exports.updateDeliveryDate = async (req, res) => {
  try {
    // update delivery date of delivery by livreur id and order id 
    const delivery = await Delivery.findOneAndUpdate({ livreur: req.params.id, order: req.params.order }, { delivery_date: req.body.delivery_date }, { new: true });
    if (!delivery) return res.status(404).json({ message: 'Livraison non trouvée' });
    res.json({message: 'Livraison mise à jour avec succès', delivery:delivery, ok:true});
  } catch (err) {
    res.status(400).json({ error: err.message, ok:false });
  }
};

exports.getByLivreurId = async (req, res) => {
  try {
      const id = req.params.id;
      // Récupération des livraisons avec les relations
      const deliveries = await Delivery.find({ livreur: id })
      .populate({
        path: 'livreur',
        select: 'address organisation', // uniquement les champs nécessaires
      })
      .populate({
        path: 'order',
        select: 'merchant total deliveryFee clientLocation status date', // éviter de renvoyer trop d'infos inutiles
        populate: {
          path: 'merchant',
          select: 'merchantName merchantAdresse', // sélectionner uniquement ce dont tu as besoin
        },
      });

    // Si aucune livraison trouvée
    if (!deliveries || deliveries.length === 0) {
      return res.json({ message: 'Aucune livraison trouvée' });
    }

    res.json(deliveries.map(delivery => ({
      _id: delivery._id,
      order: {
        _id: delivery.order._id,
        merchant: delivery.order.merchant,
        total: delivery.order.total,
        deliveryFee: delivery.order.deliveryFee,
        clientLocation: delivery.order.clientLocation,
        status: delivery.order.status,
        date: delivery.order.date,
        ship_date: delivery.ship_date,
        delivery_date: delivery.delivery_date,
        paymentStatus: delivery.paymentStatus,
      },
      livreur: delivery.livreur,
      status: delivery.status
    })));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getByLivreurAndStatus = async (req, res) => {
  try {
    const { id, status } = req.params;

    // Récupération des livraisons avec les relations
    const deliveries = await Delivery.find({ livreur: id, status })
      .populate({
        path: 'livreur',
        select: 'address organisation', // uniquement les champs nécessaires
      })
      .populate({
        path: 'order',
        select: 'merchant total deliveryFee clientLocation status date', // éviter de renvoyer trop d'infos inutiles
        populate: {
          path: 'merchant',
          select: 'merchantName merchantAdresse', // sélectionner uniquement ce dont tu as besoin
        },
      });

    // Si aucune livraison trouvée
    if (!deliveries || deliveries.length === 0) {
      return res.json({ message: 'Aucune livraison trouvée', ok: false });
    }

    // Structuration de la réponse
    const result = deliveries.map(delivery => ({
      ok: true,
      _id: delivery._id,
      status: delivery.status, // statut de la livraison
      livreur: delivery.livreur,
      order: {
        _id: delivery.order._id,
        status: delivery.order.status, // statut de la commande
        date: delivery.order.date,
        merchant: delivery.order.merchant, // déjà peuplé avec merchantName & merchantAdresse
        price: delivery.order.total,
        deliveryFee: delivery.order.deliveryFee,
        clientLocation: delivery.order.clientLocation,
        ship_date: delivery.ship_date,
        delivery_date: delivery.delivery_date,
        paymentStatus: delivery.paymentStatus,
      }
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Nombres de livraisons par livreur en nombre entier
exports.totalDeliveries = async (req, res) => {
  try {
    const id = req.params.id;
    const deliveries = await Delivery.find({ livreur: id });
    res.json({totalDeliveries:deliveries.length});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};