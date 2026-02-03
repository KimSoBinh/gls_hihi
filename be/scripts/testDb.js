const mysql = require('mysql2/promise');
require('dotenv').config();

async function testAndSetupDatabase() {
    let connection;

    try {
        console.log('🔄 Đang test kết nối MySQL...');
        console.log(`Host: ${process.env.DB_HOST}`);
        console.log(`Port: ${process.env.DB_PORT}`);
        console.log(`User: ${process.env.DB_USER}`);
        console.log(`Database: ${process.env.DB_NAME}`);

        // Kết nối đến MySQL server
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        console.log('✅ Kết nối MySQL server thành công!');

        // Tạo database nếu chưa có
        await connection.execute(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`✅ Database ${process.env.DB_NAME} đã sẵn sàng!`);

        // Chuyển sang database
        await connection.execute(`USE ${process.env.DB_NAME}`);

        // Tạo bảng users
        const createUsersTable = `
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(100) UNIQUE NOT NULL,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                full_name VARCHAR(255),
                role ENUM('admin', 'user') DEFAULT 'user',
                is_active BOOLEAN DEFAULT TRUE,
                last_login TIMESTAMP NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `;

        await connection.execute(createUsersTable);
        console.log('✅ Bảng users đã được tạo!');

        // Tạo bảng modules
        const createModulesTable = `
            CREATE TABLE IF NOT EXISTS modules (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                subtitle VARCHAR(255),
                icon VARCHAR(50),
                icon_bg VARCHAR(50),
                category VARCHAR(100),
                url TEXT,
                is_active BOOLEAN DEFAULT TRUE,
                sort_order INT DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;

        await connection.execute(createModulesTable);
        console.log('✅ Bảng modules đã được tạo!');

        // Insert dữ liệu mẫu modules nếu chưa có
        const [existingModules] = await connection.execute('SELECT COUNT(*) as count FROM modules');

        if (existingModules[0].count === 0) {
            const insertModules = `
                INSERT INTO modules (title, subtitle, icon, icon_bg, category, url, sort_order) VALUES
                ('FBO', '(Fast Business Online)', 'globe', 'bg-blue-500', 'other', 'http://erp.globallogisticservice.com:8888/GLS/Main/Login.aspx', 1),
                ('Phần mềm đấu thầu', '', 'cart', 'bg-green-500', 'purchasing', 'https://procurement.globallogisticservice.com/home', 2),
                ('Kế toán công nợ', '', 'chart', 'bg-red-500', 'accounting', 'https://ktcn-dev.lsip.com.vn/login', 3),
                ('TMS đường bộ', '', 'video', 'bg-blue-500', 'operation', '#', 4),
                ('Hóa đơn', '', 'document', 'bg-blue-500', 'accounting', '#', 5),
                ('Phần mềm quản lý vật tư', '', 'cube', 'bg-yellow-500', 'purchasing', '#', 6),
                ('TMS Tàu - Salan', '', 'cog', 'bg-red-500', 'operation', '#', 7),
                ('Báo trí báo dưỡng phương tiện xe', '', 'cog', 'bg-yellow-500', 'maintenance', '#', 8),
                ('Kế toán', '', 'chart', 'bg-purple-500', 'accounting', 'https://lookerstudio.google.com/u/0/reporting/cf5c09ff-7f9b-48dd-9109-55e4e3af85eb/page/p_11bjuz5cqd', 9),
                ('Báo trí báo dưỡng phương tiện Tàu - Salan', '', 'cog', 'bg-red-500', 'maintenance', '#', 10),
                ('Sale', '', 'chart', 'bg-yellow-500', 'dashboard', 'https://lookerstudio.google.com/u/0/reporting/c6194573-d3a1-4733-9d67-10e26fb54fbb/page/p_h51w8px2pd', 11),
                ('Shipping', '', 'truck', 'bg-red-500', 'dashboard', '#', 12),
                ('Vận hành', '', 'globe', 'bg-blue-500', 'dashboard', 'https://lookerstudio.google.com/reporting/d4cb4c54-b4ba-4581-ac8e-8e40cbcaa3f2/page/p_qyt70ld9jd', 13),
                ('Cảng', '', 'search', 'bg-purple-500', 'dashboard', '#', 14),
                ('Depot', '', 'cube', 'bg-green-500', 'dashboard', '#', 15)
            `;

            await connection.execute(insertModules);
            console.log('✅ Dữ liệu modules đã được thêm!');
        }

        // Tạo user admin mặc định
        const bcrypt = require('bcrypt');
        const [existingUsers] = await connection.execute('SELECT COUNT(*) as count FROM users');

        if (existingUsers[0].count === 0) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await connection.execute(
                'INSERT INTO users (username, email, password_hash, full_name, role) VALUES (?, ?, ?, ?, ?)',
                ['admin', 'admin@gls.com', hashedPassword, 'Administrator', 'admin']
            );
            console.log('✅ User admin đã được tạo! (admin/admin123)');
        }

        // Kiểm tra dữ liệu
        const [users] = await connection.execute('SELECT COUNT(*) as count FROM users');
        const [modules] = await connection.execute('SELECT COUNT(*) as count FROM modules');

        console.log(`📊 Tổng kết:`);
        console.log(`   - Users: ${users[0].count} records`);
        console.log(`   - Modules: ${modules[0].count} records`);
        console.log('🎉 Database setup hoàn tất!');

    } catch (error) {
        console.error('❌ Lỗi:', error.message);

        if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('🔐 Lỗi xác thực: Kiểm tra username/password MySQL');
        } else if (error.code === 'ECONNREFUSED') {
            console.error('🔌 Lỗi kết nối: MySQL server có đang chạy không?');
        }
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

testAndSetupDatabase();