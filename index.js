require("node:dns/promises").setServers(["1.1.1.1","8.8.8.8"]);

// // console.log("DNS Servers: ", dns.getServers());
// setServers(["1.1.1.1","8.8.8.8"]);

const express = require('express');

require("dotenv").config();

const connectDB = require("./db");

const app = express();


//Middleware Example
app.use((req, res, next) => {
    console.log(`${req.method} request to ${req.url}`);
    next(); //to enable the app to move to the next step in stack
})
app.use(express.json()); //middleware to parse JSON request bodies (makes our data to normal objects)
app.get('/', (request, response) => {
    response.send('Welcome to my API');
})
app.get('/about', (req, res) => {
    res.send('This is the about page')
})
app.get('/user/:id', (req, res) => {
    console.log(req.params);
    const userID = req.params.id;
    res.send(`User ID: ${userID}`)
})
app.get('/search', (req,res) => {
    const query = req.query.keyword;
    res.send(`Search Keyword: ${query}`)
})
//JSON response
app.get('/api/users',(req,res) => {
    const users = [
        {id: 1, name: 'Esther'},
        {id: 2, name: 'Alice'},
        {id: 3, name:'Rose'}
    ];
    res.json(users);
})

//POST Http method
app.post('/api/users', (req, res) => {
    const newUser = req.body;
    console.log('received user data:', newUser);
    res.status(200).json({
        message: "user created successfully",
        user: newUser
    })
})
//Addid tasks
app.post('/api/todo', (req, res) => {
    const newTask = req.body;
    console.log('Added new Task:', newTask);
    res.status(200).json({
        message: "Task added successfully",
        task: newTask
    })
})

const PORT = process.env.PORT;
app.listen(PORT,() => {
    console.log(`server is running at http://localhost:${PORT}`)
})

connectDB();