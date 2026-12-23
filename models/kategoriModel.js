const db = require('../config/db');

const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM kategori ORDER BY id_kategori ASC');
    return rows;
};

const getById = async (id) => {
    const [rows] = await db.query('SELECT * FROM kategori WHERE id_kategori = ?', [id]);
    return rows[0];
};

const create = async (nama_kategori) => {
    const [result] = await db.query('INSERT INTO kategori (nama_kategori) VALUES (?)', [nama_kategori]);
    return result.insertId;
};

const update = async (id, nama_kategori) => {
    const [result] = await db.query('UPDATE kategori SET nama_kategori = ? WHERE id_kategori = ?', [nama_kategori, id]);
    return result.affectedRows;
};

const remove = async (id) => {
    const [result] = await db.query('DELETE FROM kategori WHERE id_kategori = ?', [id]);
    return result.affectedRows;
};

module.exports = { getAll, getById, create, update, remove };
