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

const usuario = new user('murilo', '123456')
console.log(usuario)

// código omitido

const senhasComuns = ["senha", "123456", "senha123", "admin", "blink182","meuAniversario", "senha123456", "brasil", "102030"]
senhasComuns.map((senha) => {
    if (usuario.authenticate('murilo', senha)) {
        console.log(`A senha é: ${senha}`)
    } else {
        console.log("Não foi encontrada a senha do usuário.")
    }
})

