//import
import http from "http";

// logica do servidor 
const servidor = http.createServer((req, res) => {
    // headers
   res.setHeader("Content-Type", "text/html; charset=utf-8")

    // logica body de rotas
    if(req.url === "/"){

        res.end("Página incial");

    } else if(req.url === "/livros") {
        // vou no banco faço um select
        // transformo em json
        // devolve para o front
        res.end("Pagina de livros");

    }else if(req.url === "/usuarios"){

        res.end("Página de usuários");

    }else{

        res.end(" erro 404: Página não encontrada");

    }
});

servidor.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
