const crypto = require('crypto');

const hashesVazadas = [
  "b7e94be513e96e8c45cd23d162275e5a12ebde9100a425c4ebcdd7fa4dcd897c", // senha
  "6ca13d52ca70c883e0f0bb101e425a89e8624de51db2d2392593af6a84118090", // abc123
  "8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92"  // 123456
];

function criaHash (dado, estrategia) {
    return crypto.createHash(estrategia).update(dado).digest('hex') 
}

const senhasComuns = ["senha", "123456", "senha123", "admin", "blink182","meuAniversario", "senha123456", "brasil", "102030"]
const rainbowTable = senhasComuns.map((senha) => {
    return [senha, criaHash(senha, 'SHA-256')]
})

hashesVazadas.map((hash) => {
    rainbowTable.map((parGerado) => {
        if (hash === parGerado[1]) {
            return console.log(`A senha da hash ${hash} é ${parGerado[0]}.`)
        } 
    })
})


