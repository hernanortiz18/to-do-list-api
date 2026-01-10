const express = require('express');
const app = express();
process.loadEnvFile("./.env.db")

app.get('/', function (req, res) {
    res.send('Hello world!')
});

app.listen(process.env.PORT);