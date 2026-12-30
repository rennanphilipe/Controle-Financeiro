// Lê o extrato em CSV da conta Nubank
// O caminho vem do terminal para o nome do arquivo real não ficar no código
// O "Sync" faz o programa esperar a leitura terminar.
const {parse} = require('csv-parse/sync');  // usar para separar as linhas e colunas
const fs = require('fs');
const texto = fs.readFileSync(process.argv[2], 'utf8');
const pool = require('./config/db');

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
  } else if (string.includes('débito')) {
    return 'Debito';
  } else if (string.includes('Transferência')) {
    return 'Transferencia';
  } 
  return null;
}


// importar faz um loop nas linhas do extrato e imprime a data e o tipo de transação
async function importar() {
  for (const linha of linhas) {
  const tipo = converterTipo(linha['Descrição']);

  if (tipo === null) {
    console.log('Linha pulada:', linha['Descrição'].split(' - ')[0]);
    continue;
  }
  // grava no banco de dados cada linha do extrato 
  const sql = 'INSERT INTO movimentacao (id_conta, id_codigomovimentacao, tipo_movimentacao, descricao_movimentacao, valor_movimentacao, data_movimentacao) VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT DO NOTHING';
  const valores = [
    1, 
    linha.Identificador,
    tipo, 
    linha['Descrição'],
    linha['Valor'], 
    converterData(linha.Data) 
  ];


  // mostra se a linha foi inserida ou se já existia no banco
const resultado = await pool.query(sql, valores);
if (resultado.rowCount === 1) {
  console.log(`Linha inserida com sucesso.`);
} else {
  console.log(`Linha já existe no banco.`);
}
}
await pool.end();
}
importar();

 