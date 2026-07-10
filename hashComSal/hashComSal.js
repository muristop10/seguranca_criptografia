const crypto = require('crypto');
senha='123abc'

criaSaltedHash = (senha) => {
    const salt = crypto.randomBytes(16).toString('hex');
    const senhaHasheada = crypto.scryptSync(senha, salt, 64).toString('hex');
    const retornoHash = `${salt}:${senhaHasheada} `
    return retornoHash
}

class user {
    constructor(nome, senha) {
        this.nome = nome,
        [this.sal, this.hash] = criaSaltedHash(senha).split(':')
    }

    authenticate(nome, senha) {
        if (this.nome === nome) {
            const testeHash = crypto.scryptSync(senha, this.sal, 64);
            const hashReal = Buffer.from(this.hash, 'hex');

            const hashesIguais = crypto.timingSafeEqual(testeHash, hashReal);
            if (hashesIguais) {
                console.log('logado!')
            } else {
                console.log('senha ou usuario incorretos.')
            }
        }
    }
}

const usuario = new user('murilo', senha)

//sucesso
usuario.authenticate('murilo', '123abc')

//insucesso
usuario.authenticate('carlos', '123abc')
usuario.authenticate('murilo', '456abc')
