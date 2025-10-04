const express = require('express');
const router = express.Router();
const { getTodo } = require('../db/todos');

router.get('/todo/:id', async (req, res) => {
  try {
    const item = await getTodo(req.params.id);
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;