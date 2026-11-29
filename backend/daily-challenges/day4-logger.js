// Day 4: Logger Middleware
const fs = require('fs');
const path = require('path');

function logger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const responseTime = Date.now() - start;
    const log = `${timestamp} | ${req.method} ${req.url} | Status: ${res.statusCode} | ${responseTime}ms\n`;
    console.log(log.trim());

    // Bonus: write to log file
    const logPath = path.join(__dirname, 'logs.txt');
    fs.appendFile(logPath, log, (err) => {
      if (err) console.error('Failed to write log:', err);
    });
  });

  next();
}

module.exports = logger;