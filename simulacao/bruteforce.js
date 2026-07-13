const crypto = require('crypto');

class user {
    constructor(nome, senha) {
        this.nome = nome;
        this.hash = this.createHash(senha);
    }

    authenticate(nome, senha) {
        if (this.nome === nome && this.hash === this.createHash(senha)) {
            console.log('logado!')
            return true;
        }
    }

    createHash (senha) {
        return crypto.createHash('sha256')
        .update(senha)
        .digest('hex')
    }   
}

const usuario = new user('murilo', '99999')
console.log(usuario)

for (let senhaTeste = 0; senhaTeste < 10000; senhaTeste ++) {
    if (usuario.authenticate('murilo', senhaTeste.toString())) {
        console.log(`A senha do user é: ${senhaTeste}`)
    } else if (senhaTeste===9999 && !usuario.authenticate('murilo', senhaTeste.toString())) {
        console.log("Não foi encontrada a senha do usuário.")
    }
}