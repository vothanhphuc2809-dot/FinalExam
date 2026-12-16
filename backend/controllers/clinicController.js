const mongoose = require('mongoose');

const Specialty = require('../models/Specialty');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');
const Schedule = require('../models/Schedule');
const Appointment = require('../models/Appointment');

function fail(status, message) {
    throw Object.assign(new Error(message), { status });
}

function wrap(fn) {
    return async (req, res, next) => {
        try {
            await fn(req, res);
        } catch (error) {
            next(error);
        }
    };
}

function crud(Model, fields, searchField, populate = '') {
    function data(body) {
        return Object.fromEntries(
            fields.filter(k => body[k] !== undefined)
                .map(k => [k, body[k]])
        );
    }

    return {
        list: wrap(async (req, res) => {
            const filter = {};

            if (req.query.search && searchField) {
                const keyword = String(req.query.search)
                    .slice(0, 100)
                    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

                filter[searchField] = {
                    $regex: keyword,
                    $options: 'i'
                };
            }

            if (Model === Doctor && req.query.specialtyId) {
                filter.specialtyId = req.query.specialtyId;
            }

            if (Model === Schedule) {
                if (req.query.doctorId) {
                    filter.doctorId = req.query.doctorId;
                }
                if (req.query.date) {
                    filter.date = req.query.date;
                }
            }

            let query = Model.find(filter).sort({ createdAt: -1 });

            if (populate) query = query.populate(populate);

            res.json(await query);
        }),

        detail: wrap(async (req, res) => {
            let query = Model.findById(req.params.id);

            if (populate) query = query.populate(populate);

            const item = await query;

            if (!item) fail(404, 'Không tìm thấy dữ liệu');

            res.json(item);
        }),

        create: wrap(async (req, res) => {
            const item = await Model.create(data(req.body));

            res.status(201).json({
                message: 'Thêm thành công',
                item
            });
        }),

        update: wrap(async (req, res) => {
            const item = await Model.findByIdAndUpdate(
                req.params.id,
                data(req.body),
                { new: true, runValidators: true }
            );

            if (!item) fail(404, 'Không tìm thấy dữ liệu');

            res.json({
                message: 'Cập nhật thành công',
                item
            });
        }),

        remove: wrap(async (req, res) => {
            const id = req.params.id;

            if (Model === Specialty &&
                await Doctor.exists({ specialtyId: id })) {
                fail(409, 'Chuyên khoa đang có bác sĩ');
            }

            if (Model === Doctor &&
                await Schedule.exists({ doctorId: id })) {
                fail(409, 'Bác sĩ đang có lịch khám');
            }

            if (Model === Schedule &&
                await Appointment.exists({ scheduleId: id })) {
                fail(409, 'Lịch khám đang có phiếu hẹn');
            }

            const item = await Model.findByIdAndDelete(id);

            if (!item) fail(404, 'Không tìm thấy dữ liệu');

            res.json({ message: 'Xóa thành công' });
        })
    };
}

exports.specialties = crud(
    Specialty,
    ['name', 'description', 'icon'],
    'name'
);

exports.doctors = crud(
    Doctor,
    [
        'fullName', 'specialtyId', 'experience',
        'description', 'image', 'fee', 'active'
    ],
    'fullName',
    'specialtyId'
);

exports.schedules = crud(
    Schedule,
    [
        'doctorId', 'date', 'startTime',
        'endTime', 'capacity', 'active'
    ],
    'date',
    'doctorId'
);

exports.getPatients = wrap(async (req, res) => {
    const patients = await Patient.find()
        .populate('userId', 'email fullName');

    res.json(patients);
});

async function patientFilter(req) {
    if (req.user.role === 'admin') return {};

    const patient = await Patient.findOne({
        userId: req.user._id
    });

    if (!patient) fail(404, 'Không tìm thấy bệnh nhân');

    return { patientId: patient._id };
}

exports.getAppointments = wrap(async (req, res) => {
    const filter = await patientFilter(req);

    if (req.query.status) {
        filter.status = req.query.status;
    }

    const appointments = await Appointment.find(filter)
        .populate('patientId')
        .populate('doctorId')
        .populate('scheduleId')
        .sort({ createdAt: -1 });

    res.json(appointments);
});

exports.getAppointment = wrap(async (req, res) => {
    const filter = await patientFilter(req);

    const item = await Appointment.findOne({
        ...filter,
        _id: req.params.id
    })
        .populate('patientId')
        .populate('doctorId')
        .populate('scheduleId');

    if (!item) fail(404, 'Không tìm thấy lịch hẹn');

    res.json(item);
});

async function reserve(scheduleId, session) {
    const schedule = await Schedule.findOneAndUpdate(
        {
            _id: scheduleId,
            active: true,
            $expr: { $lt: ['$bookedCount', '$capacity'] }
        },
        { $inc: { bookedCount: 1 } },
        { new: true, session }
    );

    if (!schedule) {
        fail(409, 'Lịch khám không tồn tại hoặc đã đầy');
    }

    const doctor = await Doctor.findOne({
        _id: schedule.doctorId,
        active: true
    }).session(session);

    if (!doctor) fail(409, 'Bác sĩ không còn nhận lịch');

    const start = new Date(
        `${schedule.date}T${schedule.startTime}:00+07:00`
    );

    if (!Number.isFinite(start.getTime()) || start <= new Date()) {
        fail(400, 'Thời gian khám không hợp lệ hoặc đã qua');
    }

    const last = await Appointment.findOne({
        scheduleId
    }).sort({ queueNumber: -1 }).session(session);

    return {
        schedule,
        queueNumber: last ? last.queueNumber + 1 : 1
    };
}

exports.createAppointment = wrap(async (req, res) => {
    const { scheduleId, reason } = req.body;

    if (!mongoose.isValidObjectId(scheduleId) ||
        typeof reason !== 'string' ||
        !reason.trim()) {
        fail(400, 'Vui lòng chọn lịch và nhập lý do khám');
    }

    const patient = await Patient.findOne({
        userId: req.user._id
    });

    if (!patient) fail(403, 'Chỉ bệnh nhân được đặt lịch');

    let appointment;

    await mongoose.connection.transaction(async session => {
        const existing = await Appointment.findOne({
            patientId: patient._id,
            scheduleId,
            status: { $ne: 'cancelled' }
        }).session(session);

        if (existing) fail(409, 'Bạn đã đặt lịch này');

        const { schedule, queueNumber } =
            await reserve(scheduleId, session);

        [appointment] = await Appointment.create([{
            patientId: patient._id,
            doctorId: schedule.doctorId,
            scheduleId: schedule._id,
            queueNumber,
            reason: reason.trim(),
            status: 'pending'
        }], { session });
    });

    res.status(201).json({
        message: 'Đặt lịch khám thành công',
        appointment
    });
});

exports.updateAppointment = wrap(async (req, res) => {
    const { scheduleId, reason } = req.body;
    const filter = await patientFilter(req);

    if (!mongoose.isValidObjectId(scheduleId)) {
        fail(400, 'Lịch khám không hợp lệ');
    }

    await mongoose.connection.transaction(async session => {
        const item = await Appointment.findOne({
            ...filter,
            _id: req.params.id
        }).session(session);

        if (!item) fail(404, 'Không tìm thấy lịch hẹn');

        if (!['pending', 'confirmed'].includes(item.status)) {
            fail(409, 'Không thể đổi lịch hẹn này');
        }

        if (String(item.scheduleId) !== String(scheduleId)) {
            const existing = await Appointment.findOne({
                patientId: item.patientId,
                scheduleId,
                status: { $ne: 'cancelled' }
            }).session(session);

            if (existing) fail(409, 'Bệnh nhân đã đặt lịch này');

            const { schedule, queueNumber } =
                await reserve(scheduleId, session);

            await Schedule.updateOne(
                { _id: item.scheduleId, bookedCount: { $gt: 0 } },
                { $inc: { bookedCount: -1 } },
                { session }
            );

            item.scheduleId = schedule._id;
            item.doctorId = schedule.doctorId;
            item.queueNumber = queueNumber;
            item.status = 'pending';
        }

        if (typeof reason === 'string' && reason.trim()) {
            item.reason = reason.trim();
        }

        await item.save({ session });
    });

    res.json({ message: 'Đổi lịch thành công' });
});

exports.cancelAppointment = wrap(async (req, res) => {
    const filter = await patientFilter(req);

    await mongoose.connection.transaction(async session => {
        const item = await Appointment.findOne({
            ...filter,
            _id: req.params.id
        }).session(session);

        if (!item) fail(404, 'Không tìm thấy lịch hẹn');

        if (!['pending', 'confirmed'].includes(item.status)) {
            fail(409, 'Không thể hủy lịch hẹn này');
        }

        item.status = 'cancelled';
        await item.save({ session });

        await Schedule.updateOne(
            { _id: item.scheduleId, bookedCount: { $gt: 0 } },
            { $inc: { bookedCount: -1 } },
            { session }
        );
    });

    res.json({ message: 'Hủy lịch thành công' });
});

exports.updateStatus = wrap(async (req, res) => {
    const transitions = {
        pending: ['confirmed'],
        confirmed: ['checked-in'],
        'checked-in': ['completed']
    };

    const item = await Appointment.findById(req.params.id);

    if (!item) fail(404, 'Không tìm thấy lịch hẹn');

    if (!transitions[item.status]?.includes(req.body.status)) {
        fail(400, 'Trạng thái chuyển đổi không hợp lệ');
    }

    const updated = await Appointment.findOneAndUpdate(
        { _id: item._id, status: item.status },
        { status: req.body.status },
        { new: true, runValidators: true }
    );

    if (!updated) fail(409, 'Trạng thái đã thay đổi');

    res.json({
        message: 'Cập nhật trạng thái thành công',
        item: updated
    });
});

exports.dashboard = wrap(async (req, res) => {
    const [
        specialties, doctors, patients,
        schedules, appointments, pending,
        confirmed, completed, cancelled
    ] = await Promise.all([
        Specialty.countDocuments(),
        Doctor.countDocuments(),
        Patient.countDocuments(),
        Schedule.countDocuments(),
        Appointment.countDocuments(),
        Appointment.countDocuments({ status: 'pending' }),
        Appointment.countDocuments({ status: 'confirmed' }),
        Appointment.countDocuments({ status: 'completed' }),
        Appointment.countDocuments({ status: 'cancelled' })
    ]);

    res.json({
        specialties,
        doctors,
        patients,
        schedules,
        appointments,
        pending,
        confirmed,
        completed,
        cancelled
    });
});