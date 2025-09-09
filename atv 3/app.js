const express = require('express');
const app = express();
const PORT = 8081;


app.use(express.json());


app.post(`/login`, (req,res) =>{
    try {
        const {login: {usuario, senha}} =req.body
        //const {usuarios : {usuarios.nome, usuarios.senha, usuarios.email}} =req.body "segunda forma"
        if (usuario === "julia" && senha === 123){ // atribui valor a usuario e senha
            
        }
        console.log(`Usuario e senha corretos, login concluido com sucesso`);
        res.status(201).json({message:`Usuario e senha corretos, login autenticado com sucesso`})// retorna o login e senha corretos
        } catch ( error) {
        console.error(`Error:`, error);
        res.status(500).json({errorMessage:error});
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`)
})