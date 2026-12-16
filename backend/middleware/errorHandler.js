function errorHandler(err, req, res, next) {
    console.error(err.message);

    let status = err.status || 500;
    let message = status === 500
        ? 'Lỗi hệ thống'
        : err.message;

    if (err.name === 'ValidationError') {
        status = 400;
        message = err.message;
    }

    if (err.name === 'CastError') {
        status = 400;
        message = 'ID không hợp lệ';
    }

    if (err.code === 11000) {
        status = 409;
        message = 'Dữ liệu đã tồn tại';
    }

    res.status(status).json({
        success: false,
        message
    });
}

module.exports = errorHandler;