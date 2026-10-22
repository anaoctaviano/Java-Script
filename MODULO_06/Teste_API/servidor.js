// Servidor para teste
// Get - quando chamo algo, o método aparece

// 1 - Imports * -- Obrigatório
import http from "http";

// 2 - Lógica do servidor * -- Obrigatório

// Criar o servidor
// req -> request (requisição)
// res -> response (resposta)

const servidor = http.createServer((req, res) => {
    // Headers
    res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});

    // Body - Corpo da resposta
    res.end(JSON.stringify({mensagem: "A minha primeira API com Node.js"}));

    // Mostrar o método que está sendo utilizado
    console.log(req.method);
});

// 3 - Funções auxiliares
// Callbacks *
// Saber se o servidor está rodando

servidor.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

// Servidor de rotas