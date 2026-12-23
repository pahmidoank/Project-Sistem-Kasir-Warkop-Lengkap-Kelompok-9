const express = require('express');
const router = express.Router();
const stokMasukController = require('../controllers/stokMasukController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

router.get('/', verifyToken, stokMasukController.getAll);
router.post('/', verifyToken, isAdmin, stokMasukController.create);

module.exports = router;
