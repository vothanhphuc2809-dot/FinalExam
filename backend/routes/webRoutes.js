const express = require('express');
const router = express.Router();

const web = require('../controllers/webController');

router.get('/', (req, res) => {
    res.redirect('/dashboard');
});

router.get('/login', web.login);
router.get('/dashboard', web.dashboard);
router.get('/manage/:page', web.manage);

module.exports = router;