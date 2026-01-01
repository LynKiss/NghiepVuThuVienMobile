// File: controllers/auth.controller.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models'); // Đảm bảo bạn đã kết nối MySQL đúng

// Hàm đăng nhập
const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        // Tìm tài khoản trong cơ sở dữ liệu
        const user = await db.tai_khoan.findOne({ where: { username } });

        if (!user) {
            return res.status(400).json({ message: 'Tài khoản không tồn tại.' });
        }

        // So sánh mật khẩu
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Mật khẩu không đúng.' });
        }

        // Tạo JWT
        const payload = {
            id: user.id,
            username: user.username,
            role_id: user.role_id
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET || 'default_jwt_secret', { expiresIn: '1h' });

        res.json({ token }); // Trả về token JWT
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Lỗi server.' });
    }
};

module.exports = { login };
