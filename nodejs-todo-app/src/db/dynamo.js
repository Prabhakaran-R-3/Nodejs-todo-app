const AWS = require('aws-sdk');
const config = require('config');

const dynamoConfig = {
    region: config.get('database.region')
};
if (config.has('database.endpoint')) {
    dynamoConfig.endpoint = config.get('database.endpoint');
}
const dynamo = new AWS.DynamoDB.DocumentClient(dynamoConfig);
const tableName = config.get('database.tableName');

const create = async (todo) => {
    const params = {
        TableName: tableName,
        Item: todo
    };
    await dynamo.put(params).promise();
    return todo;
};

const findAll = async () => {
    const params = {
        TableName: tableName
    };
    const result = await dynamo.scan(params).promise();
    return result.Items || [];
};

const getById = async (id) => {
    const params = {
        TableName: tableName,
        Key: { id }
    };
    const result = await dynamo.get(params).promise();
    return result.Item;
};

module.exports = {
    create,
    findAll,
    getById,
};