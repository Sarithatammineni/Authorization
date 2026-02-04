const express = require('express');
const authRoutes = require('./routes/auth.routes');
const todoRoutes = require('./routes/todo.routes');
const errorHandler = require('./middleware/error.middleware');


const app = express();

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/todos', todoRoutes);

app.use(errorHandler);

module.exports = app;
