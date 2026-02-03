const mysql = require('mysql2/promise');

async function findMysqlPort() {
    const commonPorts = [3306, 3307, 8889, 8888, 3308];
    const hosts = ['127.0.0.1', 'localhost'];

    console.log('🔍 Tìm kiếm MySQL port...');

    for (const host of hosts) {
        for (const port of commonPorts) {
            try {
                console.log(`🔄 Test ${host}:${port}...`);

                const connection = await mysql.createConnection({
                    host: host,
                    port: port,
                    user: 'gls_hihi',
                    password: '',
                    database: 'gls_hihi',
                    connectTimeout: 2000
                });

                const [rows] = await connection.execute('SELECT 1 as test');
                console.log(`✅ Tìm thấy MySQL tại ${host}:${port}!`);

                await connection.end();

                // Cập nhật .env file
                console.log(`🔧 Cập nhật .env với port ${port}...`);
                return { host, port };

            } catch (error) {
                console.log(`❌ ${host}:${port} - ${error.code || error.message}`);
            }
        }
    }

    console.log('❌ Không tìm thấy MySQL server nào!');
    return null;
}

findMysqlPort();