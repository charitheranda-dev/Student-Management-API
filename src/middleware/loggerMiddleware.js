// @desc    Logs request details to the console
const logger = (req, res, next) => {
    console.log(`${req.method} request made to: ${req.url}`);
    next(); // Move to the next middleware or route
};

module.exports = {
    logger
};