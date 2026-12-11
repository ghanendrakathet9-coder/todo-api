const test = require('node:test');
const assert = require('node:assert/strict');

const todoService = require('../../services/todoService');

test('should create a Todo with default values', () => {

    todoService.resetTodos();

    const todo = todoService.createTodo({
        title: 'Learn API Testing'
    });

    assert.equal(todo.title, 'Learn API Testing');
    assert.equal(todo.description, '');
    assert.equal(todo.state, 'todo');
    assert.equal(todo.dueDate, null);

    assert.ok(todo.id);
    assert.ok(todo.createdAt);
    assert.ok(todo.updatedAt);
});

test('should return all Todos', () => {

    todoService.resetTodos();

    todoService.createTodo({ title: 'Learn JavaScript' });
    todoService.createTodo({ title: 'Learn Python' });

    const todos = todoService.getAllTodos();

    assert.equal(todos.length, 2);
    assert.equal(todos[0].title, 'Learn JavaScript');
    assert.equal(todos[1].title, 'Learn Python');
});

test('should return Todos filtered by state', () => {

    todoService.resetTodos();

    todoService.createTodo({
        title: 'Task 1',
        state: 'todo'
    });

    todoService.createTodo({
        title: 'Task 2',
        state: 'done'
    });

    todoService.createTodo({
        title: 'Task 3',
        state: 'todo'
    });

    const todos = todoService.getAllTodos('todo');

    assert.equal(todos.length, 2);
    assert.ok(todos.every(todo => todo.state === 'todo'));
});


test('should return a Todo by its ID', () => {

    todoService.resetTodos();

    const createdTodo = todoService.createTodo({
        title: 'Learn REST API'
    });

    const foundTodo = todoService.getTodoById(createdTodo.id);

    assert.ok(foundTodo);
    assert.equal(foundTodo.id, createdTodo.id);
    assert.equal(foundTodo.title, 'Learn REST API');
});

test('should return undefined when Todo ID does not exist', () => {

    todoService.resetTodos();

    const todo = todoService.getTodoById('non-existing-id');

    assert.equal(todo, undefined);
});

test('should update an existing Todo', () => {

    todoService.resetTodos();

    const createdTodo = todoService.createTodo({
        title: 'Learn JavaScript'
    });

    const updatedTodo = todoService.updateTodo(createdTodo.id, {
        title: 'Learn Advanced JavaScript',
        state: 'doing'
    });

    assert.equal(updatedTodo.title, 'Learn Advanced JavaScript');
    assert.equal(updatedTodo.state, 'doing');
    assert.equal(updatedTodo.id, createdTodo.id);
});

test('should return null when updating a Todo that does not exist', () => {

    todoService.resetTodos();

    const result = todoService.updateTodo('non-existing-id', {
        title: 'New title'
    });

    assert.equal(result, null);
});

test('should delete an existing Todo', () => {

    todoService.resetTodos();

    const createdTodo = todoService.createTodo({
        title: 'Learn Node.js'
    });

    const result = todoService.deleteTodo(createdTodo.id);

    assert.equal(result, true);
    assert.equal(todoService.getTodoById(createdTodo.id), undefined);
});

test('should return false when Todo does not exist', () => {

    todoService.resetTodos();

    const result = todoService.deleteTodo('non-existing-id');

    assert.equal(result, false);
});


test('should remove all Todos when resetTodos is called', () => {

    todoService.resetTodos();

    todoService.createTodo({ title: 'Task 1' });
    todoService.createTodo({ title: 'Task 2' });

    todoService.resetTodos();

    assert.equal(todoService.getAllTodos().length, 0);
});