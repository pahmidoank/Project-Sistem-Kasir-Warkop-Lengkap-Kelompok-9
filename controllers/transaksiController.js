const Transaksi = require('../models/transaksiModel');

const getAll = async (req, res) => {
    try {
        const data = await Transaksi.getAll();
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal mengambil riwayat transaksi' });
    }
};

const getById = async (req, res) => {
    try {
        const data = await Transaksi.getDetailById(req.params.id);
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal mengambil detail transaksi' });
    }
};

const create = async (req, res) => {
    try {
        const result = await Transaksi.createTransaksi({
            ...req.body,
            id_user: req.user.id_user
        });
        res.status(201).json({
            success: true,
            message: 'Transaksi berhasil disimpan',
            data: result
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message || 'Gagal memproses transaksi' });
    }
};

module.exports = { getAll, getById, create };
