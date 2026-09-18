// Construir meu array de produtos
const produtos = [
    {
        id: 1,
        nome: "Batata Frita",
        preco: 12
    },
    {
        id: 2,
        nome: "X-Burguer",
        preco: 20
    },
    {
        id: 3,
        nome: "Refrigerante",
        preco: 10
    },
    {
        id: 4,
        nome: "Top Sunday",
        preco: 15
    },
    {
        id: 5,
        nome: "Big Mc",
        preco: 23
    }
]

// Função buscarProdutos

async function buscarProduto(id) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const produto = produtos.find((produto) => produto.id === id);

            if (produto) {
                resolve(produto);
            }

            else {
                reject("Produto não encontrado!");
            }
        }, 1000)
    })
}

// Module para exportar

module.exports = {
    buscarProduto
}