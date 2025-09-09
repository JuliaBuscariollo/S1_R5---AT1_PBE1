const express = require('express');
const app = express();
const PORT = 8081;


app.use(express.json());


app.post(`/mensagem`, (req, res) => {
    try {
        const { mensagem: { nome, idade, time } } = req.body
        //const {usuarios : {usuarios.nome, usuarios.senha, usuarios.email}} =req.body "segunda forma"

        console.log(`Olá ${nome}, você tem ${idade} anos e torce para o ${time}`);
        res.status(201).json({ message: `Olá ${nome}, você tem ${idade} anos e torce para o ${time}` }) // retorna a respostas com os dados recolhidos
    } catch (error) {
        console.error(`Error:`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`)
})