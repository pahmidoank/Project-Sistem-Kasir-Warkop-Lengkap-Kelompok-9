const Pelanggan = require('../models/pelangganModel');

const getAll = async (req, res) => {
    try {
        const data = await Pelanggan.getAll();
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal mengambil data pelanggan' });
    }
};

const create = async (req, res) => {
    try {
        const id = await Pelanggan.create(req.body);
        res.status(201).json({ success: true, message: 'Pelanggan ditambahkan', id });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal menambah pelanggan' });
    }
};

module.exports = { getAll, create };
