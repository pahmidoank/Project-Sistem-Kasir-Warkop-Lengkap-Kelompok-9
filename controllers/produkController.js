const Produk = require('../models/produkModel');

const getAll = async (req, res) => {
    try {
        const data = await Produk.getAll();
        res.json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal mengambil data produk' });
    }
};

const create = async (req, res) => {
    try {
        const id = await Produk.create(req.body);
        res.status(201).json({ success: true, message: 'Produk berhasil ditambahkan', id });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal menambahkan produk' });
    }
};

const update = async (req, res) => {
    try {
        await Produk.update(req.params.id, req.body);
        res.json({ success: true, message: 'Produk berhasil diperbarui' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal memperbarui produk' });
    }
};

const remove = async (req, res) => {
    try {
        await Produk.remove(req.params.id);
        res.json({ success: true, message: 'Produk berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal menghapus produk' });
    }
};

module.exports = { getAll, create, update, remove };
