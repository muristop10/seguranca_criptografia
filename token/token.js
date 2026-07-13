const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const chaveSecreta = crypto.randomBytes(16);
const token = jwt.sign(
    {
        apelido: "muri",
        curso: "seguranca e node.js"
    }, chaveSecreta
)
console.log(token)

tokenDecodificado = jwt.verify(token, chaveSecreta)
console.log(tokenDecodificado)