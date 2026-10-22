// Servidos para os Livros

// Imports
import http from "http";

// Lógica

const servidorLivro = http.createServer((req, res) => {
    // Headers
    res.setHeader("Constent-Type", "text/html; charset=utf-8");

    // Body - Logicas das rotas
    // "/" - Não tem nada no caminho
    if(req.url === "/"){ 
        res.end("Pagina Inicial");
    }

    else if(req.url === "/livros"){
        // Ir no banco de dados, fazer um select na tabela livros
        // Transformar em JSON
        // Devolver para o front
        res.end("Pagina de Livros");
    }

    else if(req.url === "/usuarios"){
        res.end("Pagina de usuarios")
    }
});

// Funções auxiliares

servidorLivro.listen(3001, () => {
    console.log("Servidor rodando na porta 3000");
});