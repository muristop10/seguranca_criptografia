const crypto = require('crypto');

const { privateKey, publicKey } = crypto.
    generateKeyPairSync('rsa', 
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
})
// console.log(`Public key: ${publicKey}\nPrivate key: ${privateKey}`)

const dadosCriptografados = crypto.publicEncrypt(
    publicKey,
    Buffer.from("Mensagem secreta")
)
// TRANSMISSAO

const dadosDecifrados = crypto.privateDecrypt(
    privateKey,
    dadosCriptografados
)

console.log(dadosDecifrados.toString('utf-8'))