const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()]
});

module.exports = (req, res, next) => {
  logger.info({
    method: req.method,
    url: req.url,
    body: req.body,
    time: new Date().toISOString()
  });
  next();
};