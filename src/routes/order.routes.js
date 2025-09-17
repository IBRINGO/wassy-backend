const express = require('express');
const router = express.Router();

const orderController = require('../controllers/order.controller');

router.get('/', orderController.getAll);
router.get('/:id', orderController.getById);
router.post('/', orderController.create);
router.put('/:id', orderController.update);
router.delete('/:id', orderController.remove);
router.get('/user/:id', orderController.getOrdersByUser);
router.get('/status/:status', orderController.getOrdersByStatus);
router.put('/:id/status/:status', orderController.updateStatus);
router.put('/:id/payment/:paymentStatus', orderController.updatePaymentStatus);
router.put('/:id/ship_date/:ship_date', orderController.updateShipDate);
router.put('/:id/delivery_date/:delivery_date', orderController.updateDeliveryDate);

module.exports = router;
