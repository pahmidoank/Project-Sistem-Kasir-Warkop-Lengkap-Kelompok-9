const db = require('../config/db');

const getAll = async () => {
    const [rows] = await db.query(`
        SELECT sm.*, p.nama_produk, u.nama AS nama_user
        FROM stok_masuk sm
        JOIN produk p ON sm.id_produk = p.id_produk
        LEFT JOIN users u ON sm.id_user = u.id_user
        ORDER BY sm.tanggal DESC
    `);
    return rows;
};

const create = async ({ id_produk, id_user, jumlah, keterangan }) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        const [result] = await connection.query(
            'INSERT INTO stok_masuk (id_produk, id_user, jumlah, tanggal, keterangan) VALUES (?, ?, ?, NOW(), ?)',
            [id_produk, id_user, jumlah, keterangan || 'Restock barang']
        );

        await connection.query(
            'UPDATE produk SET stok = stok + ? WHERE id_produk = ?',
            [jumlah, id_produk]
        );

        await connection.commit();
        return result.insertId;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

module.exports = { getAll, create };
