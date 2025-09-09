const express = require('express');
const app = express();
const PORT = 8081;


app.use(express.json());


app.post(`/soma`, (req, res) => {
    try {
        const { soma: { numUm, numDois, numTres } } = req.body
        //const {usuarios : {usuarios.nome, usuarios.senha, usuarios.email}} =req.body "segunda forma"


        if (isNaN(numUm) || isNaN(numDois) || isNaN(numTres)) { // verifica se todos os valores são numericos
            return res.status(400).json({ errorMessage: "Todos os valores devem ser numéricos" });

        }
        const resultado = numUm + numDois + numTres // soma os valores recebidos

        console.log(`O resultado da soma é ${resultado}`);
        res.status(201).json({ message: `O resultado da soma é ${resultado}` })// devolve o resultado da soma
    } catch (error) {
        console.error(`Error:`, error);
        res.status(500).json({ errorMessage: error });
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`)
})