const express = require('express');
const router = express.Router();

const productController = require('../controllers/product.controller');

router.get('/', productController.getAll);
router.get('/:id', productController.getById);
router.post('/', productController.create);
router.put('/:id', productController.update);
router.delete('/:id', productController.remove);
router.get('/merchant/:id', productController.getByMerchant);
router.get('/category/:id', productController.getByCategory);
module.exports = router;
