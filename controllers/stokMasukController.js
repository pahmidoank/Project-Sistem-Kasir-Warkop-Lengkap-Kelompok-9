const StokMasuk = require('../models/stokMasukModel');

const getAll = async (req, res) => {
    try {
        const data = await StokMasuk.getAll();
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal mengambil riwayat stok masuk' });
    }
};

const create = async (req, res) => {
    try {
        const id = await StokMasuk.create({
            ...req.body,
            id_user: req.user.id_user
        });
        res.status(201).json({ success: true, message: 'Stok berhasil ditambahkan', id });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal menambah stok masuk' });
    }
};

module.exports = { getAll, create };
