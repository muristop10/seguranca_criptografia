const crypto = require('crypto');

const mensagem = 'Olá Murilo, essa é uma mensagem muito maior para testar AES-256-GCM';
const key = crypto.randomBytes(32);
const vi = crypto.randomBytes(16);

const cifra = crypto.createCipheriv('aes-256', key, vi);
const msgCifrada = cifra.update(mensagem, 'utf-8', 'hex') + cifra.final('hex');

//específico da gcm - authTag
const tag = cifra.getAuthTag();
console.log(msgCifrada)

// transmissão ------ key, vi, mensagem, tag

// decifrando
const decifra = crypto.createDecipheriv('aes-256-gcm', key, vi);
decifra.setAuthTag(tag);
const msgDecifrada = decifra.update(msgCifrada, 'hex', 'utf-8') + decifra.final('utf-8')
console.log(msgDecifrada)