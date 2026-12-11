const express = require ('express');
const {v4: uuidv4} = require('uuid');



const app = express();
const PORT = 3000;

//Middleware to parse JSON request bodies

app.use(express.json());

//Temporary in-memory data base

let todos = [];

function isValidDate(value) {
    return typeof value === 'string' &&
        /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        !isNaN(Date.parse(value)) &&
        new Date(value).toISOString().startsWith(value);
}

//First API endpoint
app.get('/', (req, res) => {
    res.send('Welcome to my Todo API !');

});


//create a new Todo
app.post('/todos', (req, res) => {

    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({
            error: 'Request body must be a JSON object'
        });
    }
    const {title, description, state, dueDate} = req.body;

    //check if title is valid

    if(typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json( {
            error: 'Title is required'
        });
    }

    if (description !== undefined && typeof description !== 'string') {
        return res.status(400).json ({
            error: 'Description must be a string'
        })
    }
    // check if state is valid

    const allowedStates = ['todo', 'doing', 'done'];
    if (state !== undefined && !allowedStates.includes(state)) {
        return res.status(400).json({
            error: 'Invalid state. Allowed values are: todo, doing, done'
        });
    }

    const todoState = state === undefined ? 'todo' : state;

    //validate duedate
    if (dueDate !== undefined && dueDate !== null && !isValidDate(dueDate)) {
    return res.status(400).json({
        error: 'Invalid dueDate. Use YYYY-MM-DD format'
    });
    }

    //create a new todo object
    const now = new Date().toISOString();
    const newTodo = {
        id: uuidv4(),
        title: title.trim(),
        description: description === undefined ? '' : description,
        state: todoState,
        dueDate: dueDate === undefined ? null : dueDate,
        createdAt: now,
        updatedAt: now
    };

    // save todo in array
    todos.push(newTodo);

    //send response
    res.status(201).json(newTodo);
});

//Get all todos
app.get('/todos', (req, res) => {

    const{ state } = req.query;

    const allowedStates = ['todo', 'doing', 'done']
    if(state === undefined) {
        return res.status(200).json(todos);
    }

    if (!allowedStates.includes(state)) {
        return res.status(400).json({
            error:'Invalid state. Allowed values are: todo, doing, done'
        })
    }

    const filteredTodos = todos.filter(todo => todo.state === state);
    res.status(200).json(filteredTodos);
});
//Get a single Todo by ID
app.get('/todos/:id', (req, res) => {
    const {id} = req.params;

    //find Todo using its ID
    const todo = todos.find(todo => todo.id === id);

    //check is Todo exists
    if (!todo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    // return te Todo
    res.status(200).json(todo);
});

app.put('/todos/:id', (req, res) => {
        
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({
            error: 'Request body must be a JSON object'
        });
    }
    const {id} = req.params;
    const todo = todos.find(item => item.id ===id);

    //check if Todo exists
    if(!todo) {
        return res.status(404).json({
            error: 'Todo not found'
        });
    }

    // Get updates from request body

    const updates = req.body;

    // Check allowed fields
    const allowedFields = ['title', 'description', 'state', 'dueDate'];
    const fields = Object.keys(updates);

    if (fields.length === 0 || fields.some(field => !allowedFields.includes(field))) {
        return res.status(400).json({
            error: 'Invalid fields in request body'
        });
    }

    //validate title
    if ('title' in updates && 
        (typeof updates.title !== 'string' || updates.title.trim() ==='')){
            return res.status(400).json({
                error: 'Title must be a non-empty string'
            });
    }

    // validate description

    if ('description' in updates && typeof updates.description !== 'string'){
        return res.status(400).json({
            error: 'Description must be a string'
        });
    }

    //Validate state

    const allowedStates = ['todo', 'doing', 'done'];

    if ('state' in updates && !allowedStates.includes(updates.state)) {
        return res.status(400).json({
            error: 'Invalid state. Allowed values are: todo, doing, done'
        });
    }

    // Validate Duedate
    if ('dueDate' in updates && 
        updates.dueDate !== null &&
        !isValidDate(updates.dueDate)) {

        return res.status(400).json({
            error: 'Invalid dueDate. Use YYYY-MM-DD format'
        });
    }

    // Trim title if provided
    if (updates.title !== undefined) {
        updates.title = updates.title.trim();
    }

    // Apply updates
    Object.assign(todo, updates);

    //update timestamp
    todo.updatedAt = new Date().toISOString();

    // Return updated Todo
    return res.status(200).json(todo);


})

app.delete('/todos/:id', (req, res) => {

    // Get ID from URL
    const { id } = req.params;

    // Find Todo index
    const todoIndex = todos.findIndex(item => item.id === id);

    // check if Todo exists
    if (todoIndex === -1) {
        return res.status(404).json({
            error: 'Todo not found'
        })
    }

    //Delete Todo form array

    todos.splice(todoIndex, 1);

    // Return success response 
    return res.status(200).json({
        message: 'Todo deleted successfully'
    })
})

app.use((err, req, res, next) => {
    if(err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            error: 'Invalid JSON format'
        })
    }

    return res.status(500).json({
            error: 'internal server error'
    })
    
})


// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
