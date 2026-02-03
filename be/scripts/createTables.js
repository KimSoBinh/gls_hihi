const { pool } = require('../config/database');

async function createTables() {
    try {
        console.log('🔄 Tạo bảng users...');

        // Tạo bảng users
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100) UNIQUE NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                full_name VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        console.log('✅ Bảng users đã được tạo!');

        // Kiểm tra bảng
        const [tables] = await pool.execute('SHOW TABLES');
        console.log('📋 Tables hiện có:');
        tables.forEach(table => {
            console.log(`   - ${Object.values(table)[0]}`);
        });

        process.exit(0);

    } catch (error) {
        console.error('❌ Lỗi:', error.message);
        process.exit(1);
    }
}

createTables();