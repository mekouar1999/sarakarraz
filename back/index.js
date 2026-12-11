const express = require('express');
const app = express();

app.listen(4000, () => {
    console.log('Server is running on port 3000');
});

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/contact', (req, res) => {
    res.send('Hello contact');
})

app.get('/contactdesara', (req, res) => {
    res.json({ message: 'Hello contact' + "bonjour sara voici eks donnes elle est en 3emmea neneeznfjzkefzejkfhzejkfhzejkfhzeu"});
})
const port = 4000;

app.listen(port, () => {
    console.log('Server is running on port ' + port);
});