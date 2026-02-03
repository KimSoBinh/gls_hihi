const { pool } = require('../config/database');

// Tạo user mới
async function createUser(username, email, password_hash, full_name) {
    const [result] = await pool.execute(
        'INSERT INTO users (username, email, password_hash, full_name) VALUES (?, ?, ?, ?)',
        [username, email, password_hash, full_name || '']
    );
    return result.insertId;
}

// Tìm user
async function findUser(identifier) {
    const [users] = await pool.execute(
        'SELECT * FROM users WHERE username = ? OR email = ?',
        [identifier, identifier]
    );
    return users[0] || null;
}

module.exports = {
    createUser,
    findUser
};