const express = require('express');
const counter = require('./counter');
const logger = require('./logger');

const router = express.Router();

router.get('/counter-increase', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-increase'");
  res.json({ count: counter.increase() });
});

router.get('/counter-read', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-read'");
  res.json({ count: counter.read() });
});

router.get('/counter-reset', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-reset'");
  res.json({ count: counter.reset() });
});

module.exports = router;