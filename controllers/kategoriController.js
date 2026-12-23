const Kategori = require('../models/kategoriModel');

const getAll = async (req, res) => {
    try {
        const data = await Kategori.getAll();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal mengambil data kategori' });
    }
};

const getById = async (req, res) => {
    try {
        const data = await Kategori.getById(req.params.id);
        if (!data) {
            return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' });
        }
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal mengambil data kategori' });
    }
};

const create = async (req, res) => {
    try {
        const { nama_kategori } = req.body;
        if (!nama_kategori) {
            return res.status(400).json({ success: false, message: 'Nama kategori wajib diisi' });
        }
        const id = await Kategori.create(nama_kategori);
        res.status(201).json({ success: true, message: 'Kategori berhasil ditambahkan', id });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal menambahkan kategori' });
    }
};

const update = async (req, res) => {
    try {
        const { nama_kategori } = req.body;
        await Kategori.update(req.params.id, nama_kategori);
        res.json({ success: true, message: 'Kategori berhasil diperbarui' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal memperbarui kategori' });
    }
};

const remove = async (req, res) => {
    try {
        await Kategori.remove(req.params.id);
        res.json({ success: true, message: 'Kategori berhasil dihapus' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Gagal menghapus kategori (mungkin sedang dipakai produk)' });
    }
};

module.exports = { getAll, getById, create, update, remove };
