const express = require('express');
const router = express.Router();

const authController = require('../controllers/authController');
const clinic = require('../controllers/clinicController');
const { auth, admin } = require('../middleware/auth');

router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

router.use(auth);

router.get('/profile', authController.getProfile);
router.put('/profile', authController.updateProfile);

function resource(path, controller) {
    router.get(path, controller.list);
    router.get(`${path}/:id`, controller.detail);

    router.post(path, admin, controller.create);
    router.put(`${path}/:id`, admin, controller.update);
    router.delete(`${path}/:id`, admin, controller.remove);
}

resource('/specialties', clinic.specialties);
resource('/doctors', clinic.doctors);
resource('/schedules', clinic.schedules);

router.get('/patients', admin, clinic.getPatients);

router.get('/appointments', clinic.getAppointments);
router.get('/appointments/:id', clinic.getAppointment);
router.post('/appointments', clinic.createAppointment);
router.put('/appointments/:id', clinic.updateAppointment);
router.delete('/appointments/:id', clinic.cancelAppointment);

router.patch(
    '/appointments/:id/status',
    admin,
    clinic.updateStatus
);

router.get('/dashboard', admin, clinic.dashboard);

module.exports = router;