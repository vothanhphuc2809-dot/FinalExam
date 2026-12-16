
require('dotenv').config();

const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const { rateLimit } = require('express-rate-limit');

const connectDB = require('./config/db');
const apiRoutes = require('./routes/apiRoutes');
const webRoutes = require('./routes/webRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Render
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Middleware
app.use(helmet());
app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Log request để tìm lỗi 404
app.use((req, res, next) => {
    console.log('REQUEST:', req.method, req.originalUrl);
    next();
});

// Rate limit
app.use('/api/auth', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    standardHeaders: 'draft-8',
    legacyHeaders: false
}));

app.get('/health', (req, res) => {
    res.json({
        success: true,
        project: 'PHUC CLINIC - SMART HEALTH',
        developer: 'Võ Thành Phúc'
    });
});

// API routes
app.use('/api', apiRoutes);

// Website routes
app.use('/', webRoutes);

// 404
app.use((req, res) => {
    console.log('404 NOT FOUND:', req.method, req.originalUrl);

    if (req.path.startsWith('/api/')) {
        return res.status(404).json({
            success: false,
            message: 'API không tồn tại',
            method: req.method,
            path: req.originalUrl
        });
    }

    return res.status(404).render('error', {
        title: '404',
        message: 'Trang bạn yêu cầu không tồn tại'
    });
});

// Error handler
app.use(errorHandler);

// Start server
async function start() {
    try {
        if (!process.env.JWT_SECRET ||
            process.env.JWT_SECRET.length < 32) {
            throw new Error('JWT_SECRET chưa hợp lệ');
        }

        if (!process.env.MONGODB_URI) {
            throw new Error('Thiếu MONGODB_URI');
        }

        await connectDB();

        const PORT = process.env.PORT || 3000;

        app.listen(PORT, '0.0.0.0', () => {
            console.log('================================');
            console.log('PHUC CLINIC - SMART HEALTH');
            console.log('Sinh vien: Vo Thanh Phuc');
            console.log('Server running on port: ' + PORT);
            console.log('================================');
        });

    } catch (error) {
        console.error('Khoi dong that bai:', error);
        process.exit(1);
    }
}

start();
