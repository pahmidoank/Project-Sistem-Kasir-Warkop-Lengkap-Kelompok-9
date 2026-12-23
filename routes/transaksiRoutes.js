const express = require('express');
const router = express.Router();
const transaksiController = require('../controllers/transaksiController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/', verifyToken, transaksiController.getAll);
router.get('/:id', verifyToken, transaksiController.getById);
router.post('/', verifyToken, transaksiController.create);

module.exports = router;
