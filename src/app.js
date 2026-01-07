const express = require('express');
const healthRouter = require('./routes/health');

const app = express();

app.use(express.json());
app.use('/health', healthRouter);

// simple root
app.get('/', (req, res) => res.json({ message: 'Welcome' }));

module.exports = app;
