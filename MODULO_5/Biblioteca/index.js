// Criar Arquivo
const fs = require("fs/promises");

async function criarArquivo() {
    const livros = [
        {
            id: 1,
            titulo: "O Senhor dos Anéis",
            autor: "J.R. R Tolkien"
        },
        {
            id: 2,
            titulo: "Harry Potter",
            autor: "J.K. Rowling"
        }
    ];
    
    // Criar o arquivo
    await fs.writeFile("livros.json", JSON.stringify(livros, null, 2));

    console.log("Arquivo Criado com Sucesso!");
}


// Listar Livros

async function listarLivros() {
    // Ler o arquivo
    const dados = await fs.readFile("livros.json", "utf-8");

    // Tranformar para objeto 
    const livros = JSON.parse(dados);

    // Exibir no console (no futuro será seu site)
    console.log(livros);   
}

// Adicionar Livros

async function adicionarLivro() {
    // Ler o arquivo
    const dados = await fs.readFile("livros.json", "utf-8");

    // Transformar para objeto (parse)
    const livros = JSON.parse(dados);

    // Adicionar livro (push)
    livros.push({
        id: 3,
        titulo: "Jogos Vorazes",
        autor: "Suzanne Collins"
    });

    // Retransformar no JSON
    await fs.writeFile("livros.json", JSON.stringify(livros, null, 2));

    // Mostrar "Livro adicionado com sucesso!"
    console.log("Livro Adicionado com Sucesso!");
}

// Alterar Livros
async function alterarLivro(id) {
    // Ler o arquivo
    const dados = await fs.readFile("livros.json", "utf-8");

    // Tranformar o arquivo JSON --> Objeto
    const livros = JSON.parse(dados);

    // Descobrir o livro
    const livro = livros.find((livro) => livro.id === id);

    // Lógica - se não existir
    // ! --> é com negação, como um false
    if(!livro){
        console.log("Livro não encontrado!");
        return;
    }
    
    // Alterar o livro
    livro.autor = "Ana Vitória";

    // Retransformar para JSON
    await fs.writeFile("livros.json", JSON.stringify(livros, null, 2));

    // Mostrar que deu certo
    console.log("Livro Alterado com Sucesso!");
}

// Deletar

async function deletarLivro(id){
    // Ler o arquivo
    const dados = await fs.readFile("livros.json", "utf-8");

    // Transformar em objeto
    const livros = JSON.parse(dados);

    // Lógica não - mensagem
    if(!livros){
        console.log("Lista de livros não encontrado");
        return;
    }
    
    // Procurar o livro a ser deletado -- Deletar os dados do livro
    const livrosAtualizados = livros.filter((livro) => livro.id !== id);

    if (livrosAtualizados.lenght === livros.lenght) {
        console.log("Livro", id, "não encontrado!");
        return;
    }

    // Retransformar para JSON
    await fs.writeFile("livros.json", JSON.stringify(livrosAtualizados, null, 2));

    // Mostrar que deu certo
    console.log("Livro Deletado com Sucesso!");
}

// Função executar

async function executar() {

    // await criarArquivo();

    // await listarLivros();

    // await adicionarLivro();

    // await listarLivros();

    // await alterarLivro(2);

    await deletarLivro(1);

    await listarLivros();
}

// Chamando o início (endpoint)
executar();