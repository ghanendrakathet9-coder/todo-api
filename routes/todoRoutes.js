
const express = require('express');
const router = express.Router();

const todoService = require('../services/todoService');

const {
    isValidDate,
    isValidState,
    isValidTitle
} = require('../utils/validators');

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


// GET /todos - Get all Todos
router.get('/', (req, res) => {

    const { state } = req.query;

    if (state !== undefined && !isValidState(state)) {
        return res.status(400).json({
            error: 'Invalid state. Allowed values are: todo, doing, done'
        });
    }

    const todos = todoService.getAllTodos(state);

    return res.status(200).json(todos);
});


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
