const Product = require('../models/Product');


exports.create = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);  
 } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const products = await Product.find().populate('merchant', '_id merchantName merchantAdresse');
    res.json(
      products.map(product =>{
        return {
          _id: product._id,
          productName: product.productName,
          productPrice: product.productPrice,
          productImage: product.productImage,
          merchant: {
            _id: product.merchant._id,
            merchantName: product.merchant.merchantName,
            merchantAdresse: product.merchant.merchantAdresse,
          }
        }
      })
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('merchant', 'merchantName merchantAdresse');
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(
      {
        _id: product._id,
        productName: product.productName,
        productPrice: product.productPrice,
        productImage: product.productImage,
        merchant: {
            _id: product.merchant._id,
            merchantName: product.merchant.merchantName,
            merchantAdresse: product.merchant.merchantAdresse,
          }
        }
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByMerchant = async (req, res) => {
  try {
    const products = await Product.find({ merchant: req.params.id }).populate('merchant', 'merchantName merchantAdresse');
    res.json(
      products.map(product => {
        return {
          _id: product._id,
          productName: product.productName,
          productPrice: product.productPrice,
          productImage: product.productImage,
          merchant: {
            _id: product.merchant._id,
            merchantName: product.merchant.merchantName,
            merchantAdresse: product.merchant.merchantAdresse,
          }
        }
      })
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getByCategory = async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.id }).populate('merchant', 'merchantName merchantAdresse');
    res.json(
      products.map(product => {
        return {
          _id: product._id,
          productName: product.productName,
          productPrice: product.productPrice,
          productImage: product.productImage,
          merchant: {
            _id: product.merchant._id,
            merchantName: product.merchant.merchantName,
            merchantAdresse: product.merchant.merchantAdresse,
          }
        }
      })
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(
      {
        _id: product._id,
        productName: product.productName,
        productPrice: product.productPrice,
        productImage: product.productImage,
        merchant: {
          _id: product.merchant._id,
          merchantName: product.merchant.merchantName,
          merchantAdresse: product.merchant.merchantAdresse,
        }
      }
    );
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Produit non trouvé' });
    res.json(
      {
        _id: product._id,
        productName: product.productName,
        productPrice: product.productPrice,
        productImage: product.productImage,
        merchant: {
          _id: product.merchant._id,
          merchantName: product.merchant.merchantName,
          merchantAdresse: product.merchant.merchantAdresse,
        }
      }
    );
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
