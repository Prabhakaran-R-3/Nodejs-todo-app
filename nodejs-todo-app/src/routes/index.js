const express = require('express');
const router = express.Router();
const todosController = require('../controllers/todos');
const healthController = require('../controllers/health');

router.get('/healthz', healthController.healthz);
router.get('/api/v1/todos', todosController.listTodos);
router.post('/api/v1/todos', todosController.createTodo);

module.exports = (app) => {
  app.use(router);
};