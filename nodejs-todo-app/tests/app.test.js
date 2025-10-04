const request = require('supertest');
const app = require('../src/app');

describe('Health Check', () => {
  it('GET /healthz returns status ok', async () => {
    const res = await request(app).get('/healthz');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.commit).toBeDefined();
  });
});

describe('API Endpoints', () => {
    it('should return a health check status', async () => {
        const response = await request(app).get('/health');
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('status', 'ok');
        expect(response.body).toHaveProperty('commitSHA');
    });

    describe('Todos API', () => {
        it('should create a new todo', async () => {
            const newTodo = { title: 'Test Todo', completed: false };
            const response = await request(app).post('/todos').send(newTodo);
            expect(response.statusCode).toBe(201);
            expect(response.body).toHaveProperty('id');
            expect(response.body.title).toBe(newTodo.title);
        });

        it('should list all todos', async () => {
            const response = await request(app).get('/todos');
            expect(response.statusCode).toBe(200);
            expect(Array.isArray(response.body)).toBe(true);
        });

        it('should return 400 for invalid todo creation', async () => {
            const invalidTodo = { title: '' }; 
            const response = await request(app).post('/todos').send(invalidTodo);
            expect(response.statusCode).toBe(400);
            expect(response.body).toHaveProperty('error');
        });
    });
});