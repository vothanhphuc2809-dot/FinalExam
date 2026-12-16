const jwt = require('jsonwebtoken');
const User = require('../models/User');

async function auth(req, res, next) {
    try {
        const header = req.headers.authorization || '';

        const token = header.startsWith('Bearer ')
            ? header.slice(7)
            : req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: 'Bạn chưa đăng nhập'
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: 'Tài khoản không tồn tại'
            });
        }

        req.user = user;
        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Phiên đăng nhập không hợp lệ'
        });
    }
}

function admin(req, res, next) {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({
            message: 'Bạn không có quyền truy cập'
        });
    }

    next();
}

module.exports = { auth, admin };