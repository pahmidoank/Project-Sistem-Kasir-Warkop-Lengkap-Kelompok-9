require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Import routes
const authRoutes = require('./routes/authRoutes');
const kategoriRoutes = require('./routes/kategoriRoutes');
const produkRoutes = require('./routes/produkRoutes');
const pelangganRoutes = require('./routes/pelangganRoutes');
const stokMasukRoutes = require('./routes/stokMasukRoutes');
const transaksiRoutes = require('./routes/transaksiRoutes');

// Middleware utama
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Menyajikan file frontend

// Pengujian koneksi database
app.get('/api/test-db', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT DATABASE() AS database_name');
        res.json({
            success: true,
            message: 'Koneksi database berhasil',
            database: rows[0].database_name
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Koneksi database gagal' });
    }
});

// Hubungkan API routes
app.use('/api/auth', authRoutes);
app.use('/api/categories', kategoriRoutes);
app.use('/api/products', produkRoutes);
app.use('/api/customers', pelangganRoutes);
app.use('/api/stock-in', stokMasukRoutes);
app.use('/api/transactions', transaksiRoutes);

// Jalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
