// Lê o extrato em CSV da conta Nubank
// O caminho vem do terminal para o nome do arquivo real não ficar no código
// O "Sync" faz o programa esperar a leitura terminar.
const {parse} = require('csv-parse/sync');  // TODO: usar para separar as linhas e colunas
const fs = require('fs');
const texto = fs.readFileSync(process.argv[2], 'utf8');
console.log(texto.length);