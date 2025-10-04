const todoService = require('../services/index');
const { v4: uuidv4 } = require('uuid');

exports.listTodos = async (req, res, next) => {
  try {
    const todos = await todoService.listTodos();
    res.json(todos);
  } catch (err) {
    next(err);
  }
};

exports.createTodo = async (req, res, next) => {
  try {
    const { title, done } = req.body;
    const todo = {
      id: uuidv4(),
      title,
      done
    };
    const created = await todoService.createTodo(todo);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

async function getTodo(id) {
  // Mocked todo item
  return { id, title: "Sample Todo", completed: false };
}
module.exports = { getTodo };