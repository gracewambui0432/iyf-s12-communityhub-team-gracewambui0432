const logger = (req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
};
const addRequestTime = (req, res, next) => {
    req.requestTime = new Date().toISOString();
    next();
};
const requireAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ error: 'No authorization header' });
    }
    next();
};
module.exports = { logger, addRequestTime, requireAuth };
