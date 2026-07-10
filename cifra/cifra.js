const mensagem = 'minha mensagem'
movimentos = 2

cifraMensagem = (mensagem, movimentos) => {
    const msgFormatada = mensagem.split('').map((letra) => {
        const idxLetra = letra.charCodeAt(0);
        return String.fromCharCode(idxLetra + movimentos)
    })

    return msgFormatada.join('')
}

descriptoMensagem = (mensagem, movimentos) => {
    const msgFormatada = mensagem.split('').map((letra) => {
        const idxLetra = letra.charCodeAt(0);
        return String.fromCharCode(idxLetra - movimentos)
    })

    return msgFormatada.join('')
}

const mensagemCifrada = cifraMensagem(mensagem, movimentos);
const mensagemDecifrada = descriptoMensagem(mensagemCifrada, movimentos)

console.log(mensagem)
console.log(mensagemCifrada)
console.log(mensagemDecifrada)