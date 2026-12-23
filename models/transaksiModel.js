const db = require('../config/db');

const getAll = async () => {
    const [rows] = await db.query(`
        SELECT t.*, u.nama AS nama_kasir, pl.nama_pelanggan, pb.metode_pembayaran, pb.jumlah_bayar, pb.kembalian
        FROM transaksi t
        LEFT JOIN users u ON t.id_user = u.id_user
        LEFT JOIN pelanggan pl ON t.id_pelanggan = pl.id_pelanggan
        LEFT JOIN pembayaran pb ON t.id_transaksi = pb.id_transaksi
        ORDER BY t.tanggal DESC
    `);
    return rows;
};

const getDetailById = async (id_transaksi) => {
    const [transaksi] = await db.query('SELECT * FROM transaksi WHERE id_transaksi = ?', [id_transaksi]);
    const [items] = await db.query(`
        SELECT dt.*, p.nama_produk 
        FROM detail_transaksi dt 
        JOIN produk p ON dt.id_produk = p.id_produk 
        WHERE dt.id_transaksi = ?
    `, [id_transaksi]);
    return { transaksi: transaksi[0], items };
};

const createTransaksi = async ({ id_user, id_pelanggan, items, metode_pembayaran, jumlah_bayar }) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        let total_harga = 0;
        for (const item of items) {
            total_harga += item.harga * item.jumlah;
        }

        if (jumlah_bayar < total_harga) {
            throw new Error('Jumlah bayar kurang dari total belanja!');
        }

        const kembalian = jumlah_bayar - total_harga;

        // 1. Insert tabel transaksi
        const [trxResult] = await connection.query(
            'INSERT INTO transaksi (id_user, id_pelanggan, tanggal, total_harga) VALUES (?, ?, NOW(), ?)',
            [id_user, id_pelanggan || null, total_harga]
        );
        const id_transaksi = trxResult.insertId;

        // 2. Insert detail_transaksi & kurangi stok produk
        for (const item of items) {
            const subtotal = item.harga * item.jumlah;
            await connection.query(
                'INSERT INTO detail_transaksi (id_transaksi, id_produk, jumlah, subtotal) VALUES (?, ?, ?, ?)',
                [id_transaksi, item.id_produk, item.jumlah, subtotal]
            );

            await connection.query(
                'UPDATE produk SET stok = stok - ? WHERE id_produk = ?',
                [item.jumlah, item.id_produk]
            );
        }

        // 3. Insert tabel pembayaran
        await connection.query(
            'INSERT INTO pembayaran (id_transaksi, metode_pembayaran, jumlah_bayar, kembalian, tanggal_bayar) VALUES (?, ?, ?, ?, NOW())',
            [id_transaksi, metode_pembayaran || 'Tunai', jumlah_bayar, kembalian]
        );

        await connection.commit();
        return { id_transaksi, total_harga, jumlah_bayar, kembalian };
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

module.exports = { getAll, getDetailById, createTransaksi };
