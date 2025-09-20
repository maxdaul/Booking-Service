require('dotenv').config();
const express = require('express');
const apiRouter = require('./routes/api');
const {initDatabase} = require("./utils/database");

const app = express();
const port = process.env.PORT;
initDatabase()

app.use(express.json());
app.use(express.static('public'));

app.use('/api', apiRouter);

app.listen(port, () => {
    console.log(`Сервер запущен на порте ${port}`);
});