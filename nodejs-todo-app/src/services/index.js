const TodoModel = require('../db/dynamo');

const createTodo = async (todoData) => {
    if (!todoData.title || typeof todoData.done !== 'boolean') {
        throw new Error('Invalid todo data');
    }
    return await TodoModel.create(todoData);
};

const listTodos = async () => {
    return await TodoModel.findAll();
};

module.exports = {
    createTodo,
    listTodos,
};