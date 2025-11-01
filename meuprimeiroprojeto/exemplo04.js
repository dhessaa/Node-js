//Importar o módulo 'fs' File System

//Inicializando o modulo
const fs = require('fs')

console.log("Iniciando nosso script...")

const mensagem = "Log do dia: o usúario acessou o sistema"

fs.writeFileSync('log.txt', mensagem)

try {
    fs.writeFileSync('log.txt', mensagem)
    console.log('Arquivo "log.txt"escrito com sucesso!Modo Síncrono')
} catch (error) {
console.error('Ops! Ocorreu um erro ao escrever o arquivo:',error)
}

console.log(..."Script finalizado!...")