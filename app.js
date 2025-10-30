const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 8081;
const pathFile = "./livro.json";

//MIDDLEWARE Para ler json 
app.use(express.json());

app.post("/livro", (req, res) => {

    try {

        const { tituloLivro, autor, anoPubli, qtdExemplares } = req.body;

        if (tituloLivro == "" || tituloLivro == undefined || autor == "" || autor == undefined || anoPubli == "" || anoPubli == undefined || isNaN(anoPubli) || qtdExemplares == "" || qtdExemplares == undefined || isNaN(qtdExemplares)) {
            res.status(400).json({ error: `campo inserido invalido` })
        }

        const livro = {
            tituloLivro: tituloLivro,
            autor: autor,
            anoPublicado: anoPubli,
            qtdExemplares: qtdExemplares
        }

        const data = fs.readFileSync(pathFile, "utf-8"); // LÊ O ARQUIVO
        const livros = JSON.parse(data); // CONVERTER O ARQUIVO DE JSON PARA JS

        livros.push(livro); //EMPURRA PARA O JSON

        fs.writeFileSync(pathFile, JSON.stringify(livros, null, 4)); // CONVERTE JS PARA JSON

        res.status(201).json({
            message: "Produto cadastrado com sucesso",
            livro: livro
        })
    } catch (error) {

        console.error(`Error interno de servidor: ${error}`)
        res.status(500).json({ error: `Erro interno no servidor para cadastrar o livro` });
    }
});

app.get("/livro", (req, res) => {
    try {

        const { titulo } = req.query;

        const data = fs.readFileSync(pathFile, "utf-8");
        let livros = JSON.parse(data)

        if (titulo) {
            livros = livros.filter(livro => livro.tituloLivro.toLowerCase().includes(titulo.toLowerCase()));
        }

        res.status(200).json(livros);

    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:",error)
        res.status(500).json({ error: `Erro interno no servidor para consultar o livro` })
    }
});

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
});



