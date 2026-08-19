'use strict';

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const rotaPessoas = require('./rotas/pessoas-rotas');

const app = express();
app.use(cors({origin:"*"}));
app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Hello Word');
});

app.use('/pessoas',rotaPessoas);

app.listen(3000, () => {
    console.log(`Servidor rodando na porta 3000`);
});
