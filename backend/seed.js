require('dotenv').config();

const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('./config/db');

const User = require('./models/User');

async function seed() {
    try {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password ||
            password.length < 12 ||
            Buffer.byteLength(password) > 72) {
            throw new Error(
                'Can ADMIN_EMAIL va ADMIN_PASSWORD hop le'
            );
        }

        await connectDB();

        const exists = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!exists) {
            await User.create({
                fullName: 'Võ Thành Phúc',
                email: email.trim().toLowerCase(),
                password: await bcrypt.hash(password, 12),
                role: 'admin'
            });

            console.log('Tao tai khoan admin thanh cong');
        } else {
            console.log('Email da ton tai');
        }

    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seed();