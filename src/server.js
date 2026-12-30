const express = require('express');
const app = express();
const port = 3000;
const pool = require('./config/db');

app.get('/', (req, res) => {
    res.send('Controle financeiro funcionando!');
});



app.get('/movimentacoes', async (req, res) => {
    try {
        const resultado = await pool.query('SELECT * FROM movimentacao ORDER BY data_movimentacao DESC');
        res.json(resultado.rows);
    } catch (error) {
        console.error('Erro ao buscar movimentações:', error);
        res.status(500).send('Erro ao buscar movimentações');
    }     
});  

app.listen(port, '127.0.0.1', () => {
    console.log(`Servidor rodando em ${port}`);
});