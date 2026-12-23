const express = require('express');
const router = express.Router();
const kategoriController = require('../controllers/kategoriController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, kategoriController.getAll);
router.get('/:id', verifyToken, kategoriController.getById);
router.post('/', verifyToken, isAdmin, kategoriController.create);
router.put('/:id', verifyToken, isAdmin, kategoriController.update);
router.delete('/:id', verifyToken, isAdmin, kategoriController.remove);

module.exports = router;
