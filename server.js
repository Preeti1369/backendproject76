//im[port express from 'express';]
let express = require('express');
let server = express();

//create an api which returns hello world
server.get('/', (req, res) => {
    res.json("Hello World!");
})

server.get('/health', (req, res) => {
    res.json("ok ,server is u[ and running");
})

server.get('/page', (req, res) => {
    res.sendFile("./index1.html", { root: __dirname });
})


server.get('/products', (req, res) => {
    res.sendFile("./products.html", { root: __dirname });
})

server.get('/women', (req, res) => {
    res.sendFile("./women.html", { root: __dirname });
})

server.get('/men', (req, res) => {
    res.sendFile("./men.html", { root: __dirname });
})

server.get('/accessories', (req, res) => {
    res.sendFile("./accessories.html", { root: __dirname });
})

server.get('/cart', (req, res) => {
    res.sendFile("./cart.html", { root: __dirname });
})


server.listen(5000, () => {
    console.log("Server started on port 4000");
})

