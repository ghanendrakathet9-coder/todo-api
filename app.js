const express = require ('express');
const todoRoutes = require('./routes/todoRoutes')

const app = express();

//Middleware to parse JSON request bodies
app.use(express.json());

//First API endpoint (WELCOME)
app.get('/', (req, res) => {
    res.send('Welcome to my Todo API !');
});

// Todo routes
app.use('/todos', todoRoutes);

// Error handling middleware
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

module.exports = app;