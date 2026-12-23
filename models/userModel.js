const db = require('../config/db');

const findByUsername = async (username) => {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
};

const createUser = async ({ nama, username, password, role }) => {
    const [result] = await db.query(
        'INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)',
        [nama, username, password, role || 'kasir']
    );
    return result.insertId;
};

const getAllUsers = async () => {
    const [rows] = await db.query('SELECT id_user, nama, username, role FROM users');
    return rows;
};

module.exports = { findByUsername, createUser, getAllUsers };
