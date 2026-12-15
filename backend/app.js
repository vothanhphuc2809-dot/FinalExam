require('dotenv').config();

const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const connectDB = require('./config/db');
const apiRoutes = require('./routes/apiRoutes');
const webRoutes = require('./routes/webRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(
    path.join(__dirname, 'public')
));

app.use((req, res, next) => {
    console.log(
        new Date().toISOString(),
        req.method,
        req.path
    );

    next();
});

app.use('/api/auth', rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 50,
    message: {
        message: 'Quá nhiều yêu cầu, vui lòng thử lại sau'
    }
}));

app.get('/health', (req, res) => {
    res.json({
        success: true,
        project: 'PHUC CLINIC - SMART HEALTH',
        developer: 'Võ Thành Phúc'
    });
});

app.use('/api', (req, res, next) => {
    delete req.cookies.token;
    next();
}, apiRoutes);

app.use('/', webRoutes);

app.use((req, res) => {
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({
            message: 'API không tồn tại'
        });
    }

    res.status(404).render('error', {
        title: '404',
        message: 'Trang bạn yêu cầu không tồn tại'
    });
});

app.use(errorHandler);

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
            console.log('Website: http://localhost:' + PORT);
            console.log('================================');
        });

    } catch (error) {
        console.error('Khoi dong that bai:', error.message);
        process.exit(1);
    }
}

start();