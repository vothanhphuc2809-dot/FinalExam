const $ = id => document.getElementById(id);

const token = sessionStorage.getItem('token');

async function api(path, method = 'GET', body) {
    const response = await fetch('/api' + path, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? {
                Authorization: 'Bearer ' + token
            } : {})
        },
        ...(body !== undefined ? {
            body: JSON.stringify(body)
        } : {})
    });

    const data = await response.json();

    if (response.status === 401 && token) {
        sessionStorage.removeItem('token');
        location.href = '/login';
    }

    if (!response.ok) {
        throw new Error(data.message || 'Có lỗi xảy ra');
    }

    return data;
}

function message(text) {
    if ($('message')) {
        $('message').textContent = text;
    }
}

async function run(fn) {
    try {
        await fn();
    } catch (error) {
        message(error.message);
    }
}

const loginForm = $('loginForm');

if (loginForm) {
    loginForm.addEventListener('submit', event => {
        event.preventDefault();

        run(async () => {
            const data = Object.fromEntries(
                new FormData(loginForm)
            );

            const result = await api(
                '/auth/login', 'POST', data
            );

            if (result.user.role !== 'admin') {
                throw new Error(
                    'Chỉ quản trị viên được sử dụng Website'
                );
            }

            sessionStorage.setItem('token', result.token);
            location.href = '/dashboard';
        });
    });
} else if (!token) {
    location.replace('/login');
}

if ($('logout')) {
    $('logout').onclick = () => {
        sessionStorage.removeItem('token');
        location.href = '/login';
    };
}

if ($('dashboard') && token) {
    run(async () => {
        const data = await api('/dashboard');

        Object.entries(data).forEach(([key, value]) => {
            if ($(key)) {
                $(key).textContent = value;
            }
        });
    });
}

const configs = {
    specialties: [
        ['name', 'Tên chuyên khoa'],
        ['description', 'Mô tả'],
        ['icon', 'Biểu tượng']
    ],

    doctors: [
        ['fullName', 'Họ tên bác sĩ'],
        ['specialtyId', 'Chuyên khoa', 'specialties'],
        ['experience', 'Kinh nghiệm (năm)', 'number'],
        ['description', 'Giới thiệu'],
        ['fee', 'Phí khám', 'number']
    ],

    schedules: [
        ['doctorId', 'Bác sĩ', 'doctors'],
        ['date', 'Ngày khám', 'date'],
        ['startTime', 'Giờ bắt đầu', 'time'],
        ['endTime', 'Giờ kết thúc', 'time'],
        ['capacity', 'Số lượng bệnh nhân', 'number']
    ],

    patients: [
        ['fullName', 'Họ tên'],
        ['phone', 'Điện thoại'],
        ['gender', 'Giới tính'],
        ['address', 'Địa chỉ']
    ],

    appointments: [
        ['patientId', 'Bệnh nhân'],
        ['doctorId', 'Bác sĩ'],
        ['scheduleId', 'Lịch khám'],
        ['queueNumber', 'Số thứ tự'],
        ['reason', 'Lý do khám'],
        ['status', 'Trạng thái']
    ],

    profile: [
        ['fullName', 'Họ tên'],
        ['email', 'Email'],
        ['role', 'Vai trò']
    ]
};

const statuses = {
    pending: 'Chờ xác nhận',
    confirmed: 'Đã xác nhận',
    'checked-in': 'Đã tiếp nhận',
    completed: 'Hoàn thành',
    cancelled: 'Đã hủy'
};

const management = $('management');

if (management && token) {
    const page = management.dataset.page;
    const fields = configs[page];

    const editable = [
        'specialties',
        'doctors',
        'schedules'
    ].includes(page);

    let items = [];
    let editingId = null;

    $('addButton').hidden = !editable;

    function display(value) {
        if (value === null || value === undefined) {
            return '—';
        }

        if (typeof value === 'object') {
            return value.fullName ||
                value.name ||
                (value.date
                    ? value.date + ' ' + value.startTime
                    : value._id);
        }

        return statuses[value] || String(value);
    }

    function button(label, action) {
        const element = document.createElement('button');

        element.className = 'btn';
        element.textContent = label;
        element.onclick = () => run(action);

        return element;
    }

    function renderTable() {
        const head = $('tableHead');
        const body = $('tableBody');

        head.replaceChildren();
        body.replaceChildren();

        const header = document.createElement('tr');

        [...fields.map(f => f[1]), 'Thao tác']
            .forEach(label => {
                const th = document.createElement('th');
                th.textContent = label;
                header.appendChild(th);
            });

        head.appendChild(header);

        const keyword = $('search').value.toLowerCase();

        const filtered = items.filter(item =>
            fields.some(([key]) =>
                display(item[key])
                    .toLowerCase()
                    .includes(keyword)
            )
        );

        if (!filtered.length) {
            const row = body.insertRow();
            const cell = row.insertCell();

            cell.colSpan = fields.length + 1;
            cell.textContent = 'Chưa có dữ liệu';

            return;
        }

        filtered.forEach(item => {
            const row = body.insertRow();

            fields.forEach(([key]) => {
                const cell = row.insertCell();
                cell.textContent = display(item[key]);
            });

            const actions = row.insertCell();

            if (editable) {
                actions.appendChild(
                    button('Sửa', () => openEditor(item))
                );

                actions.appendChild(
                    button('Xóa', async () => {
                        if (!confirm('Bạn muốn xóa dữ liệu này?')) {
                            return;
                        }

                        await api(
                            '/' + page + '/' + item._id,
                            'DELETE'
                        );

                        await load();
                        message('Xóa thành công');
                    })
                );
            }

            if (page === 'appointments') {
                const next = {
                    pending: 'confirmed',
                    confirmed: 'checked-in',
                    'checked-in': 'completed'
                }[item.status];

                if (next) {
                    actions.appendChild(
                        button(statuses[next], async () => {
                            await api(
                                '/appointments/' +
                                item._id + '/status',
                                'PATCH',
                                { status: next }
                            );

                            await load();
                            message('Cập nhật thành công');
                        })
                    );
                }

                if (['pending', 'confirmed']
                    .includes(item.status)) {

                    actions.appendChild(
                        button('Hủy lịch', async () => {
                            if (!confirm('Xác nhận hủy lịch?')) {
                                return;
                            }

                            await api(
                                '/appointments/' + item._id,
                                'DELETE'
                            );

                            await load();
                            message('Đã hủy lịch');
                        })
                    );
                }
            }

            if (page === 'profile') {
                actions.appendChild(
                    button('Cập nhật', () => openEditor(item))
                );
            }
        });
    }

    async function load() {
        const data = await api('/' + page);

        items = page === 'profile'
            ? [data.user]
            : data;

        renderTable();
    }

    async function openEditor(item = null) {
        editingId = item?._id || null;

        $('formTitle').textContent = item
            ? 'Cập nhật thông tin'
            : 'Thêm dữ liệu mới';

        const container = $('fields');
        container.replaceChildren();

        const formFields = page === 'profile'
            ? [['fullName', 'Họ tên']]
            : fields;

        for (const [key, label, type] of formFields) {
            const title = document.createElement('label');
            title.textContent = label;
            container.appendChild(title);

            let input;

            if (['specialties', 'doctors'].includes(type)) {
                input = document.createElement('select');

                const options = await api('/' + type);

                options.forEach(option => {
                    const element = document.createElement('option');

                    element.value = option._id;
                    element.textContent =
                        option.fullName || option.name;

                    input.appendChild(element);
                });
            } else {
                input = document.createElement('input');
                input.type = type || 'text';

                if (type === 'number') {
                    input.min = 0;
                }
            }

            input.name = key;
            input.required = ![
                'description', 'icon'
            ].includes(key);

            if (item) {
                input.value =
                    item[key]?._id ?? item[key] ?? '';
            }

            container.appendChild(input);
        }

        $('editor').hidden = false;
    }

    $('addButton').onclick = () => run(() => openEditor());

    $('cancelEdit').onclick = () => {
        $('editor').hidden = true;
    };

    $('refresh').onclick = () => run(load);
    $('search').oninput = renderTable;

    $('editor').onsubmit = event => {
        event.preventDefault();

        run(async () => {
            const data = Object.fromEntries(
                new FormData($('editor'))
            );

            ['experience', 'fee', 'capacity']
                .forEach(key => {
                    if (key in data) {
                        data[key] = Number(data[key]);
                    }
                });

            if (page === 'profile') {
                await api('/profile', 'PUT', data);
            } else {
                await api(
                    '/' + page +
                    (editingId ? '/' + editingId : ''),
                    editingId ? 'PUT' : 'POST',
                    data
                );
            }

            $('editor').hidden = true;

            await load();
            message('Lưu dữ liệu thành công');
        });
    };

    run(load);
}