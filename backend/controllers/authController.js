const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const User = require('../models/User');
const Patient = require('../models/Patient');

function createToken(user) {
    return jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
}

exports.register = async (req, res, next) => {
    try {
        const { fullName, email, password, phone } = req.body;

        if (
            typeof fullName !== 'string' ||
            !fullName.trim() ||
            typeof email !== 'string' ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
            typeof password !== 'string' ||
            password.length < 8 ||
            Buffer.byteLength(password) > 72
        ) {
            return res.status(400).json({
                message: 'Thông tin đăng ký không hợp lệ'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const exists = await User.findOne({
            email: normalizedEmail
        });

        if (exists) {
            return res.status(409).json({
                message: 'Email đã được sử dụng'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        let user;

        await mongoose.connection.transaction(async session => {
            [user] = await User.create([{
                fullName: fullName.trim(),
                email: normalizedEmail,
                password: hashedPassword,
                role: 'patient'
            }], { session });

            await Patient.create([{
                userId: user._id,
                fullName: user.fullName,
                phone: typeof phone === 'string' ? phone : ''
            }], { session });
        });

        res.status(201).json({
            message: 'Đăng ký thành công',
            token: createToken(user),
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== 'string' ||
            typeof password !== 'string'
        ) {
            return res.status(400).json({
                message: 'Vui lòng nhập email và mật khẩu'
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+password');

        if (!user || !(await bcrypt.compare(
            password, user.password
        ))) {
            return res.status(401).json({
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        res.json({
            message: 'Đăng nhập thành công',
            token: createToken(user),
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        next(error);
    }
};

exports.getProfile = async (req, res, next) => {
    try {
        const patient = await Patient.findOne({
            userId: req.user._id
        });

        res.json({
            user: req.user,
            patient
        });

    } catch (error) {
        next(error);
    }
};

exports.updateProfile = async (req, res, next) => {
    try {
        const { fullName, phone, address } = req.body;

        if (
            typeof fullName !== 'string' ||
            !fullName.trim()
        ) {
            return res.status(400).json({
                message: 'Họ tên không được để trống'
            });
        }

        await mongoose.connection.transaction(async session => {
            await User.findByIdAndUpdate(
                req.user._id,
                { fullName: fullName.trim() },
                { session, runValidators: true }
            );

            if (req.user.role === 'patient') {
                await Patient.findOneAndUpdate(
                    { userId: req.user._id },
                    {
                        fullName: fullName.trim(),
                        phone: typeof phone === 'string' ? phone : '',
                        address: typeof address === 'string' ? address : ''
                    },
                    { session, runValidators: true }
                );
            }
        });

        res.json({
            message: 'Cập nhật hồ sơ thành công'
        });

    } catch (error) {
        next(error);
    }
};