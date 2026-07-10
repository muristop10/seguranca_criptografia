const crypto = require('crypto');

const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa',
    {
        modulusLength: 2048,

        publicKeyEncoding: {
            type: 'spki',
            format: 'pem',
        },
        privateKeyEncoding: {
            type: 'pkcs8',
            format: 'pem',
        },
    }
)

let dados = 'Essa string vai ser assinada.'

// Assinatura
const assinador = crypto.createSign('rsa-sha256');
assinador.update(dados);
assinador.end();

const assinatura = assinador.sign(privateKey, 'hex');
console.log(`Assinatura: ${assinatura}`)

// dados += 'arquivo alterado'

// envio do documento -------- documento + assinatura + publicKey
const verificador = crypto.createVerify('rsa-sha256');
verificador.update(dados)
verificador.end();

const dadosVerificados = verificador.verify(publicKey, assinatura, 'hex');

console.log(dadosVerificados)