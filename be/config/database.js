const mysql = require('mysql2/promise');
require('dotenv').config();

// Cấu hình kết nối database
const dbConfig = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
};

// Tạo connection pool
const pool = mysql.createPool(dbConfig);

// Test kết nối
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Kết nối MySQL thành công!');
        console.log(`📊 Database: ${process.env.DB_NAME}`);
        connection.release();
        return true;
    } catch (error) {
        console.error('❌ Lỗi kết nối MySQL:', error.message);
        return false;
    }
};

module.exports = { pool, testConnection };