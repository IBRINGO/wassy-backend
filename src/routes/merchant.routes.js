const express = require('express');
const router = express.Router();
const merchantController = require('../controllers/merchant.controller');

router.get('/', merchantController.getAll);
router.get('/:id', merchantController.getById);
router.get('/category/:id', merchantController.getByCategory);
router.post('/', merchantController.create);
router.put('/:id', merchantController.update);
router.delete('/:id', merchantController.remove);


module.exports = router;
