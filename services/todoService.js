
const { v4: uuidv4 } = require('uuid');

// Temporary in-memory database
let todos = [];

// Get all Todos
function getAllTodos(state) {
    if (state === undefined) {
        return todos;
    }

    return todos.filter(todo => todo.state === state);
}

// Get one Todo by ID
function getTodoById(id) {
    return todos.find(todo => todo.id === id);
}

// Create a new Todo
function createTodo(data) {
    const now = new Date().toISOString();

    const newTodo = {
        id: uuidv4(),
        title: data.title.trim(),
        description: data.description === undefined ? '' : data.description,
        state: data.state === undefined ? 'todo' : data.state,
        dueDate: data.dueDate === undefined ? null : data.dueDate,
        createdAt: now,
        updatedAt: now
    };

    todos.push(newTodo);

    return newTodo;
}

// Update an existing Todo
function updateTodo(id, updates) {
    const todo = getTodoById(id);

    if (!todo) {
        return null;
    }

    const changes = { ...updates };

    if (changes.title !== undefined) {
        changes.title = changes.title.trim();
    }

    Object.assign(todo, changes);

    todo.updatedAt = new Date().toISOString();

    return todo;
}

// Delete a Todo
function deleteTodo(id) {
    const todoIndex = todos.findIndex(todo => todo.id === id);

    if (todoIndex === -1) {
        return false;
    }

    todos.splice(todoIndex, 1);

    return true;
}
// Reset Todos(used for testing)
function resetTodos() {
    todos = [];

}

module.exports = {
    getAllTodos,
    getTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
    resetTodos
};


