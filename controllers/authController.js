const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
require('dotenv').config();

const register = async (req, res) => {
    try {
        const { nama, username, password, role } = req.body;
        if (!nama || !username || !password) {
            return res.status(400).json({ success: false, message: 'Nama, username, dan password wajib diisi' });
        }

        const existingUser = await User.findByUsername(username);
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Username sudah terdaftar' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const id = await User.createUser({ nama, username, password: hashedPassword, role });

        res.status(201).json({
            success: true,
            message: 'Registrasi berhasil',
            data: { id_user: id, nama, username, role: role || 'kasir' }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Gagal melakukan registrasi' });
    }
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findByUsername(username);

        if (!user) {
            return res.status(401).json({ success: false, message: 'Username atau password salah' });
        }

        // Mendukung password yang sudah di-hash bcrypt maupun plain text (jika input manual di phpMyAdmin)
        const isMatch = user.password.startsWith('$2')
            ? await bcrypt.compare(password, user.password)
            : password === user.password;

        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Username atau password salah' });
        }

        const token = jwt.sign(
            { id_user: user.id_user, username: user.username, role: user.role, nama: user.nama },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            success: true,
            message: 'Login berhasil',
            token,
            user: { id_user: user.id_user, nama: user.nama, username: user.username, role: user.role }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Terjadi kesalahan server saat login' });
    }
};

module.exports = { register, login };
