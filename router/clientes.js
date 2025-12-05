//  rotas de clientes para inserir, listar, atualizar e deletar clientes

const express = require('express');
const router = express.Router();
const Cliente = require('../model/cliente');

// Rota para adicionar um novo cliente
router.post('/cadastrar',(req,res) =>{
    const { nomeSobrenome, email, telefone, mensagem, contato, opcao, novidadeEmail } = req.body;
    const novoCliente = new Cliente(nomeSobrenome, email, telefone, mensagem, contato, opcao, novidadeEmail);
    
     cliente.salvar()
      .then(() => res.send('Cliente cadastrado com sucesso!'))
        .catch(err => res.status(500).send('Erro ao cadastrar cliente: ' + err.message));

});
module.exports = router;




