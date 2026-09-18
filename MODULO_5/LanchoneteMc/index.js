// Exports e Imports
const fs = require("fs/promises");
const {buscarUsuario} = require("./usuarios");
const {buscarProduto} = require("./produtos");
const {buscarPedidos} = require("./pedidos");

// Função

async function fecharConta(usuarioId) {
    try{
        // Usuário
        console.log("Buscando Usuário...")
        const usuario = await buscarUsuario(usuarioId);
        console.log(usuario);

        // Produto -- Já conferimos se está funcionando
        // console.log("Buscando Produto...");
        // const produto = await buscarProduto(usuarioId);
        // console.log(produto);

        // Pedido

        console.log("Buscando Pedidos...")
        const pedidos = await buscarPedidos(usuarioId);

        // Total geral
        let totalGeral = 0;

        // Array para os itens
        const itensConta = [];

        // Varrer os pedidos para ver se tem pedidos do cliente
        // Varrer os itens(produtos) e adicionar(push) os itens no itensCompra
        // Estrutura da comanda
        for(const pedido of pedidos){
            const produto = await buscarProduto(pedido.produtoId);
            const subTotal = produto.preco * pedido.quantidade;

            itensConta.push({
                item: produto.nome,
                quantidade: pedido.quantidade,
                precoUnitario: produto.preco,
                subTotal: subTotal
            });

            totalGeral += subTotal;
        }

        // Construir nosso arquivo
        const comanda = {
            estabelecimento: "LanchoneteMc",
            cliente: {
                id: usuario.id,
                nome: usuario.nome
            },
            itens: itensConta,
            totalPagar: totalGeral
        }

        await fs.writeFile("comandaCliente.json", JSON.stringify(comanda, null, 2), "utf-8");
    }
    catch(erro){
        console.error("Erro ao fechar a conta", erro);
    }
}

fecharConta(1);