//Configurando o servidor Express e dotenv

require('dotenv').config({ path: 'variaveis.env' });
const express = require('express');
const app = express();
const bodyParser = require('body-parser');

const path = require('path');


const db = require('./database/connection');

app.use('express.urlencoded'({ extended: true }));
app.use(express.json());

app.use(bodyParser.json(path.join(__dirname, 'public')));

app.listen(process.env.PORT,()=>{
    console.log(`Servidor rodando em: https://localhost:${process.env.PORT}`);
});

app.get('/',(req,res)=>{
    res.send('Bem-vindo à Barbearia Space for Men!');
});

