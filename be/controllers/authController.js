const bcrypt = require('bcrypt');
const { createUser, findUser } = require('../models/User');

// Đăng ký
async function register(req, res) {
    try {
        const { username, email, password, full_name } = req.body;

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Tạo user
        await createUser(username, email, hashedPassword, full_name);

        res.json('Đăng ký thành công!');
        
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            res.json('Username hoặc email đã tồn tại');
        } else {
            res.json('Lỗi đăng ký: ' + error.message);
        }
    }
}

// Đăng nhập
async function login(req, res) {
    try {
        const { username, password } = req.body;

        // Tìm user
        const user = await findUser(username);

        if (!user) {
            return res.json('Sai tài khoản hoặc mật khẩu');
        }

        // Kiểm tra password
        const isValidPassword = await bcrypt.compare(password, user.password_hash);

        if (!isValidPassword) {
            return res.json('Sai tài khoản hoặc mật khẩu');
        }

        // Đăng nhập thành công
        res.json({
            message: 'Đăng nhập thành công!',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                full_name: user.full_name
            }
        });

    } catch (error) {
        res.json('Lỗi đăng nhập');
    }
}

module.exports = {
    register,
    login
};