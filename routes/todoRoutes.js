
const express = require('express');
const router = express.Router();

const todoService = require('../services/todoService');

const todosToCsv = require('../utils/csv')

const {
    isValidDate,
    isValidState,
    isValidTitle
} = require('../utils/validators');


/**
 * @swagger
 * /todos:
 *   post:
 *     summary: Create a new Todo
 *     description: Creates a new Todo item.
 *     tags:
 *       - Todos
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *                 example: Learn Node.js
 *               description:
 *                 type: string
 *                 example: Understand Express and REST APIs
 *               state:
 *                 type: string
 *                 enum: [todo, doing, done]
 *                 example: doing
 *               dueDate:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: '2026-12-20'
 *     responses:
 *       201:
 *         description: Todo created successfully.
 *       400:
 *         description: Invalid input.
 */

// POST /todos - Create a new Todo
router.post('/', (req, res) => {

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({
            error: 'Request body must be a JSON object'
        });
    }

    const { title, description, state, dueDate } = req.body;

    if (!isValidTitle(title)) {
        return res.status(400).json({
            error: 'Title is required'
        });
    }

    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json({
            error: 'Description must be a string'
        });
    }

    if (state !== undefined && !isValidState(state)) {
        return res.status(400).json({
            error: 'Invalid state. Allowed values are: todo, doing, done'
        });
    }

    if (dueDate !== undefined && dueDate !== null && !isValidDate(dueDate)) {
        return res.status(400).json({
            error: 'Invalid dueDate. Use YYYY-MM-DD format'
        });
    }

    const newTodo = todoService.createTodo(req.body);

    return res.status(201).json(newTodo);
});



/**
 * @swagger
 * /todos:
 *   get:
 *     summary: Retrieve all Todos
 *     description: Retrieves all Todos, optionally filtered by state.
 *     tags:
 *       - Todos
 *     parameters:
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *           enum: [todo, doing, done]
 *         required: false
 *         description: Filter Todos by their state.
 *     responses:
 *       200:
 *         description: Todos retrieved successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   title:
 *                     type: string
 *                   description:
 *                     type: string
 *                   state:
 *                     type: string
 *                   dueDate:
 *                     type: string
 *                     nullable: true
 *                   createdAt:
 *                     type: string
 *                   updatedAt:
 *                     type: string
 *           text/csv:
 *             schema:
 *               type: string
 *               example: |
 *                 id,title,description,state,dueDate,createdAt,updatedAt
 *                 123,Learn Node.js,Practice Express,doing,2026-12-20,2026-12-10,2026-12-10
 *       400:
 *         description: Invalid state filter.
 *       406:
 *         description: Requested response format is not supported.
 */



// GET /todos - Get all Todos
router.get('/', (req, res) => {

    const { state } = req.query;

    if (state !== undefined && !isValidState(state)) {
        return res.status(400).json({
            error: 'Invalid state. Allowed values are: todo, doing, done'
        });
    }
    // Check which response format the client accepts
    const format = req.accepts(['application/json', 'text/csv']);

    if (!format) {
        return res.status(406).json({
            error: 'Not acceptable. Supported formats are JSON and CSV.'
        });
    }

    const todos = todoService.getAllTodos(state);
    //Return CSV if requested
    if (format === 'text/csv') {
        return res.type('text/csv').send(todosToCsv(todos));
    }
    //otherwise, return JSON
    return res.status(200).json(todos);
});


/**
 * @swagger
 * /todos/{id}:
 *   get:
 *     summary: Retrieve a Todo by ID
 *     description: Retrieves a specific Todo using its unique ID.
 *     tags:
 *       - Todos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the Todo.
 *     responses:
 *       200:
 *         description: Todo retrieved successfully.
 *       404:
 *         description: Todo not found.
 */

// GET /todos/:id - Get a single Todo
router.get('/:id', (req, res) => {

    const todo = todoService.getTodoById(req.params.id);

    if (!todo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    return res.status(200).json(todo);
});


/**
 * @swagger
 * /todos/{id}:
 *   put:
 *     summary: Update an existing Todo
 *     description: Updates one or more fields of an existing Todo.
 *     tags:
 *       - Todos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the Todo.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Learn Python
 *               description:
 *                 type: string
 *                 example: Practice Python programming
 *               state:
 *                 type: string
 *                 enum: [todo, doing, done]
 *                 example: done
 *               dueDate:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *                 example: '2026-12-20'
 *     responses:
 *       200:
 *         description: Todo updated successfully.
 *       400:
 *         description: Invalid update data.
 *       404:
 *         description: Todo not found.
 */

// PUT /todos/:id - Update a Todo
router.put('/:id', (req, res) => {
     // 1. Check whether the Todo exists
    const existingTodo = todoService.getTodoById(req.params.id);

    if (!existingTodo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }   

    //validate request body
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({
            error: 'Request body must be a JSON object'
        });
    }

    const updates = req.body;

    const allowedFields = ['title', 'description', 'state', 'dueDate'];
    const fields = Object.keys(updates);

    if (fields.length === 0 || fields.some(field => !allowedFields.includes(field))) {
        return res.status(400).json({
            error: 'Invalid fields in request body'
        });
    }

    if ('title' in updates && !isValidTitle(updates.title)) {
        return res.status(400).json({
            error: 'Title must be a non-empty string'
        });
    }

    if ('description' in updates && typeof updates.description !== 'string') {
        return res.status(400).json({
            error: 'Description must be a string'
        });
    }

    if ('state' in updates && !isValidState(updates.state)) {
        return res.status(400).json({
            error: 'Invalid state. Allowed values are: todo, doing, done'
        });
    }

    if ('dueDate' in updates &&
        updates.dueDate !== null &&
        !isValidDate(updates.dueDate)) {

        return res.status(400).json({
            error: 'Invalid dueDate. Use YYYY-MM-DD format'
        });
    }

    const updatedTodo = todoService.updateTodo(req.params.id, updates);

    if (!updatedTodo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    return res.status(200).json(updatedTodo);
});


/**
 * @swagger
 * /todos/{id}:
 *   delete:
 *     summary: Delete a Todo
 *     description: Deletes an existing Todo using its unique ID.
 *     tags:
 *       - Todos
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique ID of the Todo.
 *     responses:
 *       200:
 *         description: Todo deleted successfully.
 *       404:
 *         description: Todo not found.
 */

// DELETE /todos/:id - Delete a Todo
router.delete('/:id', (req, res) => {

    const deleted = todoService.deleteTodo(req.params.id);

    if (!deleted) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    return res.status(200).json({
        message: 'Todo deleted successfully'
    });
});

module.exports = router;
