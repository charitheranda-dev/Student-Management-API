// @desc    Global Error Handling Middleware
const errorHandler = (err, req, res, next) => {
    // If status code is 200 but an error occurred, set it to 500 (Server Error)
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

    res.status(statusCode).json({
        success: false,
        message: err.message,
        // Only show the error stack trace if we are in 'development' mode
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
};

module.exports = {
    errorHandler
};