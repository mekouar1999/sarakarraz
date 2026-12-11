const express = require('express');
const app = express();

require('dotenv').config();
const connectDB = require('./config/connectDB');

app.get('/', (req, res) => {
    res.send('Hello World');
});

connectDB();
const port = 4000;

app.listen(port, () => {
    console.log('Server is running on port ' + port);
});