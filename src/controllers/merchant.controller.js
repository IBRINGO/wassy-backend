const Merchant = require('../models/Merchant');


exports.create = async (req, res) => {
  try {
    const merchant = await Merchant.create(req.body);
    res.status(201).json(merchant);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const merchants = await Merchant.find().populate('category', 'name');
    res.json(merchants.map(merchant => {
      return {
        _id: merchant._id,
        merchantName: merchant.merchantName,
        merchantDescription: merchant.merchantDescription,
        merchantAdresse: merchant.merchantAdresse,
        merchantImage: merchant.merchantImage,
        category: {
          _id: merchant.category._id,
          name: merchant.category.categoryName,
        }
      }
    }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const merchant = await Merchant.findById(req.params.id).populate('category');
    if (!merchant) return res.status(404).json({ message: 'Commerçant non trouvé' });
    res.json({
      _id: merchant._id,
      merchantName: merchant.merchantName,
      merchantDescription: merchant.merchantDescription,
      merchantAdresse: merchant.merchantAdresse,
      merchantImage: merchant.merchantImage,
      category: {
        _id: merchant.category._id,
        name: merchant.category.categoryName,
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByCategory = async (req, res) => {
  try {
    const merchants = await Merchant.find({ category: req.params.id }).populate('category', 'name');
    res.json(merchants.map(merchant => {
      return {
        _id: merchant._id,
        merchantName: merchant.merchantName,
        merchantDescription: merchant.merchantDescription,
        merchantAdresse: merchant.merchantAdresse,
        merchantImage: merchant.merchantImage,
        category: {
          _id: merchant.category._id,
          name: merchant.category.categoryName,
        }
      }
    }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const merchant = await Merchant.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!merchant) return res.status(404).json({ message: 'Commerçant non trouvé' });
    res.json({
      _id: merchant._id,
      merchantName: merchant.merchantName,
      merchantDescription: merchant.merchantDescription,
      merchantAdresse: merchant.merchantAdresse,
      merchantImage: merchant.merchantImage,
      category: {
        _id: merchant.category._id,
        name: merchant.category.categoryName,
      }
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const merchant = await Merchant.findByIdAndDelete(req.params.id);
    if (!merchant) return res.status(404).json({ message: 'Commerçant non trouvé' });
    res.json({ message: 'Commerçant supprimé avec succès', merchant: {
      _id: merchant._id,
      merchantName: merchant.merchantName,
      merchantDescription: merchant.merchantDescription,
      merchantAdresse: merchant.merchantAdresse,
      merchantImage: merchant.merchantImage,
      category: {
        _id: merchant.category._id,
        name: merchant.category.categoryName,
      }
    }});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
