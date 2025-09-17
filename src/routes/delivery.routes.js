const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/delivery.controller');

router.get('/', deliveryController.getAll);
router.get('/:id', deliveryController.getById);
router.post('/', deliveryController.create);
router.put('/:id', deliveryController.update);
router.delete('/:id', deliveryController.remove);
router.put('/:id/status/:order', deliveryController.updateStatus);
router.get('/livreur/:id', deliveryController.getByLivreurId);
router.get('/livreur/:id/status/:status', deliveryController.getByLivreurAndStatus);
router.get('/livreur/:id/total', deliveryController.totalDeliveries);
router.put('/:id/payment/:order', deliveryController.updatePaymentStatus);
router.put('/:id/ship_date/:order', deliveryController.updateShipDate);
router.put('/:id/delivery_date/:order', deliveryController.updateDeliveryDate);

module.exports = router;

