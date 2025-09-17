const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const livreurRoutes = require('./livreur.routes');
const categoryRoutes = require('./category.routes');
const merchantRoutes = require('./merchant.routes');
const productRoutes = require('./product.routes');
const orderRoutes = require('./order.routes');
const deliveryRoutes = require('./delivery.routes');

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/livreurs', livreurRoutes);
router.use('/categories', categoryRoutes);
router.use('/merchants', merchantRoutes);
router.use('/products', productRoutes);
router.use('/orders', orderRoutes);
router.use('/deliveries', deliveryRoutes);

module.exports = router;
