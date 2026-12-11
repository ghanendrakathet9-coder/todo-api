const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../../app');
const todoService = require('../../services/todoService');


const { beforeEach } = require('node:test');

beforeEach(() => {
    todoService.resetTodos();
});

test('GET / should return welcome message', async () => {

    const response = await request(app).get('/');

    assert.equal(response.status, 200);
    assert.equal(response.text, 'Welcome to my Todo API !');
});

test('POST /todos should create a new Todo', async () => {

    const response = await request(app)
        .post('/todos')
        .send({
            title: 'Learn Integration Testing',
            description: 'Practice using Supertest'
        });

    assert.equal(response.status, 201);
    assert.equal(response.body.title, 'Learn Integration Testing');
    assert.equal(response.body.description, 'Practice using Supertest');
    assert.equal(response.body.state, 'todo');
    assert.ok(response.body.id);
});

test('POST /todos should reject an empty title', async () => {

    const response = await request(app)
        .post('/todos')
        .send({
            title: ''
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.error, 'Title is required');
});

test('GET /todos should return all Todos', async () => {

    await request(app)
        .post('/todos')
        .send({ title: 'Learn JavaScript' });

    await request(app)
        .post('/todos')
        .send({ title: 'Learn Python' });

    const response = await request(app).get('/todos');

    assert.equal(response.status, 200);
    assert.equal(response.body.length, 2);
    assert.equal(response.body[0].title, 'Learn JavaScript');
    assert.equal(response.body[1].title, 'Learn Python');
});

test('GET /todos should filter Todos by state', async () => {

    await request(app)
        .post('/todos')
        .send({ title: 'Task 1', state: 'todo' });

    await request(app)
        .post('/todos')
        .send({ title: 'Task 2', state: 'done' });

    const response = await request(app).get('/todos?state=done');

    assert.equal(response.status, 200);
    assert.equal(response.body.length, 1);
    assert.equal(response.body[0].state, 'done');
});

test('GET /todos should reject an invalid state filter', async () => {

    const response = await request(app).get('/todos?state=pending');

    assert.equal(response.status, 400);
    assert.ok(response.body.error);
});

test('GET /todos/:id should return a Todo', async () => {

    const createResponse = await request(app)
        .post('/todos')
        .send({ title: 'Learn GraphQL' });

    const id = createResponse.body.id;

    const response = await request(app).get(`/todos/${id}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.id, id);
    assert.equal(response.body.title, 'Learn GraphQL');
});

test('GET /todos/:id should return 404 when Todo does not exist', async () => {

    const response = await request(app).get('/todos/non-existing-id');

    assert.equal(response.status, 404);
    assert.equal(response.body.error, 'Todo not found');
});

test('GET /todos should return Todos in CSV format', async () => {

    await request(app)
        .post('/todos')
        .send({ title: 'Learn JavaScript' });

    const response = await request(app)
        .get('/todos')
        .set('Accept', 'text/csv');

    assert.equal(response.status, 200);
    assert.match(response.headers['content-type'], /text\/csv/);
    assert.ok(response.text.includes('title'));
    assert.ok(response.text.includes('Learn JavaScript'));
});

test('GET /todos should return Todos in JSON format', async () => {

    await request(app)
        .post('/todos')
        .send({ title: 'Learn Python' });

    const response = await request(app)
        .get('/todos')
        .set('Accept', 'application/json');

    assert.equal(response.status, 200);
    assert.match(response.headers['content-type'], /application\/json/);
    assert.equal(response.body[0].title, 'Learn Python');
});

test('GET /todos should return 406 for unsupported format', async () => {

    const response = await request(app)
        .get('/todos')
        .set('Accept', 'application/xml');

    assert.equal(response.status, 406);
    assert.ok(response.body.error);
});


test('PUT /todos/:id should update a Todo', async () => {

    const createResponse = await request(app)
        .post('/todos')
        .send({ title: 'Learn JavaScript' });

    const id = createResponse.body.id;

    const response = await request(app)
        .put(`/todos/${id}`)
        .send({
            title: 'Learn Advanced JavaScript',
            state: 'doing'
        });

    assert.equal(response.status, 200);
    assert.equal(response.body.title, 'Learn Advanced JavaScript');
    assert.equal(response.body.state, 'doing');
});

test('PUT /todos/:id should reject an invalid state', async () => {

    const createResponse = await request(app)
        .post('/todos')
        .send({ title: 'Learn Python' });

    const id = createResponse.body.id;

    const response = await request(app)
        .put(`/todos/${id}`)
        .send({ state: 'pending' });

    assert.equal(response.status, 400);
    assert.ok(response.body.error);
});

test('DELETE /todos/:id should delete a Todo', async () => {

    const createResponse = await request(app)
        .post('/todos')
        .send({ title: 'Learn Node.js' });

    const id = createResponse.body.id;

    const response = await request(app).delete(`/todos/${id}`);

    assert.equal(response.status, 200);
    assert.equal(response.body.message, 'Todo deleted successfully');

    const getResponse = await request(app).get(`/todos/${id}`);

    assert.equal(getResponse.status, 404);
});

test('DELETE /todos/:id should return 404 for a nonexistent Todo', async () => {

    const response = await request(app).delete('/todos/non-existing-id');

    assert.equal(response.status, 404);
    assert.equal(response.body.error, 'Todo not found');
});