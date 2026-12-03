//load express module
const express = require('express');
require('dotenv').config();


// create an express app
const app = express();
//const path = require('path');

//app.use(express.static(path.join(__dirname, 'Public')));
 
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT;
app.get('/', (req, res) => { 
res.sendFile(__dirname + '/index.html');
    //res.sendFile(path.join(__dirname, 'views','index.html'));
})

app.get('/home', (req, res) => {
    res.send("This is you Home Page");
});
app.get('/register', (req, res) => {
    res.send("");
});

app.listen(PORT, () => {
    console.log(`server has started successfully, and running at http://localhost:${PORT}`);
})