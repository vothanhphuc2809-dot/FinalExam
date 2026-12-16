const pages = {
    specialties: 'Quản lý chuyên khoa',
    doctors: 'Quản lý bác sĩ',
    patients: 'Quản lý bệnh nhân',
    schedules: 'Quản lý lịch khám',
    appointments: 'Quản lý phiếu hẹn',
    profile: 'Hồ sơ cá nhân'
};

exports.login = (req, res) => {
    res.render('login', {
        title: 'Đăng nhập'
    });
};

exports.dashboard = (req, res) => {
    res.render('dashboard', {
        title: 'Dashboard'
    });
};

exports.manage = (req, res) => {
    const page = req.params.page;

    if (!Object.hasOwn(pages, page)) {
        return res.status(404).render('error', {
            title: 'Không tìm thấy',
            message: 'Trang không tồn tại'
        });
    }

    res.render('manage', {
        title: pages[page],
        page
    });
};