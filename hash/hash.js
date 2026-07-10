const crypto = require('crypto');

const criaHash = (senha) => {
    return crypto.createHash('sha256')
    .update(senha)
    .digest('hex')
}

console.log(criaHash('123abc'))

class user {
    constructor(nome, senha) {
        this.nome = nome;
        this.hash = criaHash(senha);
    }

    authenticate(nome, senha) {
        if (this.nome === nome && this.hash === criaHash(senha)) {
            console.log('logado!')
        } else {
            console.log('senha ou user incorreto.')
        }
    }
}

const usuario = new user('murilo', '123abc')
console.log(usuario)

// sucesso
usuario.authenticate('murilo', '123abc')

// falha
usuario.authenticate('murilo', '456abc')
usuario.authenticate('julio', '123abc')