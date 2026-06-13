const express = require('express');
const app = express();
const port = 3000;

app.get('/',(req,res)=>{
    res.send("helloo from express js")
})

app.get('/about', (req, res) => {
    res.send("this is about servers");
});

app.get('/skills', (req, res) => {
    res.send("Mern Stack");
});

app.get('/project', (req, res) => {
    res.send("Home Rental Website");
});

app.get('/contact', (req, res) => {
    res.send("9392354703");
});

app.get('/info',(req,res)=>{
    console.log('Request Method :' , req.method);
    console.log("Request Url : ",req.url);
    console.log("check your terminal for request info ")
})

app.get('/greet',(req,res)=>{
    const name = req.query.name;
    res.send(`Hello ${name || 'Guest'}!`)
})

app.listen(port , ()=>{
    console.log(`server is running  at http://localhost:${port}`)
})

