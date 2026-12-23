const express = require('express');
const router = express.Router();
const produkController = require('../controllers/produkController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, produkController.getAll);
router.post('/', verifyToken, isAdmin, produkController.create);
router.put('/:id', verifyToken, isAdmin, produkController.update);
router.delete('/:id', verifyToken, isAdmin, produkController.remove);

module.exports = router;
