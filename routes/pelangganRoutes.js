const express = require('express');
const router = express.Router();
const pelangganController = require('../controllers/pelangganController');
const { verifyToken } = require('../middleware/authMiddleware');

router.get('/', verifyToken, pelangganController.getAll);
router.post('/', verifyToken, pelangganController.create);

module.exports = router;
