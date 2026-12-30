// Lê o extrato em CSV da conta Nubank
// O caminho vem do terminal para o nome do arquivo real não ficar no código
// O "Sync" faz o programa esperar a leitura terminar.
const {parse} = require('csv-parse/sync');  // usar para separar as linhas e colunas
const fs = require('fs');
const texto = fs.readFileSync(process.argv[2], 'utf8');

//transforma o texto em lista
const linhas = parse(texto, {
  columns: true,
  skip_empty_lines: true
});
// mostra quantas linhas foram lidas
console.log(linhas.length);

//ver nome dos campos
console.log(Object.keys(linhas[0]));

//converte data do formato brasileiro para o americano
function converterData(data) {
const partes = data.split('/'); 
const [dia, mes, ano] = partes;
return `${ano}-${mes}-${dia}`;
}

//identifica o tipo de transação
function converterTipo(string) {
  if (string.includes('Pix')) {
    return 'Pix';
  } else if (string.includes('Débito')) {
    return 'Débito';
  } 
  return null;
}

//Analisa cada linha do extrato
for (const linha of linhas) {
  const tipo = converterTipo(linha['Descrição']);

  if (tipo === null) {
    console.log('Linha pulada');
    continue;
  }

  console.log(converterData(linha.Data));
  console.log(tipo);
}


