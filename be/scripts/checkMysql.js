const mysql = require('mysql2/promise');

async function checkMysqlConnection() {
    console.log('🔍 Kiểm tra kết nối MySQL...');

    // Test với root user
    const configs = [
        {
            name: 'Root user (no password)',
            config: {
                host: 'localhost',
                port: 3306,
                user: 'root',
                password: ''
            }
        },
        {
            name: 'Root user (password: root)',
            config: {
                host: 'localhost',
                port: 3306,
                user: 'root',
                password: 'root'
            }
        },
        {
            name: 'GLS user',
            config: {
                host: 'localhost',
                port: 3306,
                user: 'gls_hihi',
                password: ''
            }
        }
    ];

    for (const { name, config } of configs) {
        try {
            console.log(`\n🔄 Test ${name}...`);
            const connection = await mysql.createConnection(config);

            // Test query
            const [rows] = await connection.execute('SELECT VERSION() as version');
            console.log(`✅ ${name} - Thành công!`);
            console.log(`   MySQL Version: ${rows[0].version}`);

            // Kiểm tra databases
            const [databases] = await connection.execute('SHOW DATABASES');
            console.log(`   Databases: ${databases.map(db => Object.values(db)[0]).join(', ')}`);

            await connection.end();

            // Nếu kết nối thành công, tạo user và database
            if (config.user === 'root') {
                await createUserAndDatabase(config);
            }

            break; // Dừng khi tìm được kết nối thành công

        } catch (error) {
            console.log(`❌ ${name} - Lỗi: ${error.message}`);
        }
    }
}

async function createUserAndDatabase(rootConfig) {
    try {
        console.log('\n🔄 Tạo user và database...');
        const connection = await mysql.createConnection(rootConfig);

        // Tạo database
        await connection.execute('CREATE DATABASE IF NOT EXISTS gls_db');
        console.log('✅ Database gls_db đã được tạo!');

        // Tạo user (nếu chưa có)
        try {
            await connection.execute("CREATE USER 'gls_hihi'@'localhost' IDENTIFIED BY ''");
            console.log('✅ User gls_hihi đã được tạo!');
        } catch (error) {
            if (error.code === 'ER_CANNOT_USER') {
                console.log('ℹ️ User gls_hihi đã tồn tại');
            }
        }

        // Cấp quyền
        await connection.execute("GRANT ALL PRIVILEGES ON gls_db.* TO 'gls_hihi'@'localhost'");
        await connection.execute('FLUSH PRIVILEGES');
        console.log('✅ Đã cấp quyền cho user gls_hihi!');

        await connection.end();

    } catch (error) {
        console.error('❌ Lỗi tạo user/database:', error.message);
    }
}

checkMysqlConnection();