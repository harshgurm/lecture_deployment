const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const port = process.env.PORT;
const connection = require('./connection');

app.get('/departments', (req, res) => {
    connection.query('SELECT * FROM robogarden_recentlywe.departments', (err, results) => {
        if (err) throw err;
        return res.json(results);
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});