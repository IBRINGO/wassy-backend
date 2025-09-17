const express = require('express');
const router = express.Router();
const livreurController = require('../controllers/livreur.controller');

router.get('/', livreurController.getAll);
router.get('/:id', livreurController.getById);
router.post('/', livreurController.create);
router.put('/:id', livreurController.update);
router.put('/user/:id', livreurController.updateByUserId);
router.get('/user/:id', livreurController.getByUserId);
router.delete('/:id', livreurController.remove);

module.exports = router;
