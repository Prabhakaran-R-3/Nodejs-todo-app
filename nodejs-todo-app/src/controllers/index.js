import { v4 as uuidv4 } from 'uuid';
import AWS from 'aws-sdk';
import config from 'config';

const dynamoConfig = {
    region: config.get('database.region')
};
if (config.has('database.endpoint')) {
    dynamoConfig.endpoint = config.get('database.endpoint');
}

const dynamo = new AWS.DynamoDB.DocumentClient(dynamoConfig);
const tableName = config.get('database.tableName');

export const healthCheck = (req, res) => {
    res.status(200).json({
        status: 'ok',
        commit: process.env.COMMIT_SHA || 'unknown'
    });
};

export const createTodo = async (req, res) => {
    const { title, done } = req.body;
    if (!title || typeof done !== 'boolean') {
        return res.status(400).json({ error: 'Invalid payload' });
    }
    const todo = { id: uuidv4(), title, done };
    const params = { TableName: tableName, Item: todo };
    try {
        await dynamo.put(params).promise();
        res.status(201).json(todo);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create todo' });
    }
};

export const listTodos = async (req, res) => {
    const params = { TableName: tableName };
    try {
        const data = await dynamo.scan(params).promise();
        res.json(data.Items || []);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
};