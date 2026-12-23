const db = require('../config/db');

const getAll = async () => {
    const [rows] = await db.query('SELECT * FROM pelanggan ORDER BY id_pelanggan ASC');
    return rows;
};

const create = async ({ nama_pelanggan, no_hp, alamat }) => {
    const [result] = await db.query(
        'INSERT INTO pelanggan (nama_pelanggan, no_hp, alamat) VALUES (?, ?, ?)',
        [nama_pelanggan, no_hp, alamat]
    );
    return result.insertId;
};

module.exports = { getAll, create };
