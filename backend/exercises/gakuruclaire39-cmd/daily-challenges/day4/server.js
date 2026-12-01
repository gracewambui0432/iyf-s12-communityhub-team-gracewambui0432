const http = require('http');
const logger = require('./day4-logger.js');

const server = http.createServer((req, res) => {
  logger(req, res, () => {
    res.end('Day 4 logger works');
  });
});

server.listen(3004, () => {
  console.log('Day 4 running on 3004');
});