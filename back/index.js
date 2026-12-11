const express = require('express');
const app = express();
const cors = require('cors');

require('dotenv').config();
const connectDB = require('./config/connectDB');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/api/hello', (req, res) => {
    res.json({ message: 'Hello depuis le back !' });
});

connectDB();
const port = 4000;

app.listen(port, () => {
    console.log('Server is running on port ' + port);
});