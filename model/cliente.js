// importar conexión a la base de datos
const db = require('../database/connection');


// Función para obtener todos los clientes

class Cliente { 
    constructor(nomeSobrenome,email,telefone,mensagem,contato,opcao,novidadeEmail) {
        this.nomeSobrenome = nomeSobrenome;
        this.email = email; 
        this.telefone = telefone;
        this.mensagem = mensagem;
        this.contato = contato;
        this.opcao = opcao;
        this.novidadeEmail = novidadeEmail ? 1 : 0;
    }

    salvar() {

        return db.promise().execute(
            'INSERT INTO clientes (nomeSobrenome, email, telefone, mensagem, contato, opcao, novidadeEmail) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [this.nomeSobrenome, this.email, this.telefone, this.mensagem, this.contato, this.opcao, this.novidadeEmail]
        )


}


}
