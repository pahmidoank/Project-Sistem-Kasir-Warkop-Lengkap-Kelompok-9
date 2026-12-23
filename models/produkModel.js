const db = require('../config/db');

const getAll = async () => {
    const [rows] = await db.query(`
        SELECT p.*, k.nama_kategori 
        FROM produk p 
        LEFT JOIN kategori k ON p.id_kategori = k.id_kategori 
        ORDER BY p.id_produk ASC
    `);
    return rows;
};

const getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM produk WHERE id_produk = ?', [id]);
    return rows[0];
};

const create = async ({ id_kategori, nama_produk, harga, stok }) => {
    const [result] = await db.query(
        'INSERT INTO produk (id_kategori, nama_produk, harga, stok) VALUES (?, ?, ?, ?)',
        [id_kategori, nama_produk, harga, stok || 0]
    );
    return result.insertId;
};

const update = async (id, { id_kategori, nama_produk, harga, stok }) => {
    const [result] = await db.query(
        'UPDATE produk SET id_kategori = ?, nama_produk = ?, harga = ?, stok = ? WHERE id_produk = ?',
        [id_kategori, nama_produk, harga, stok, id]
    );
    return result.affectedRows;
};

const remove = async (id) => {
    const [result] = await db.query('DELETE FROM produk WHERE id_produk = ?', [id]);
    return result.affectedRows;
};

module.exports = { getAll, getById, create, update, remove };
