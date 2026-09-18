// Construindo o objeto com usuários
const usuarios = [
    {
        id: 1,
        nome: "Ana Vitória",
        whats: "1699999999",
        email: "ana.vitoria@gmail.com",
        cep: "13560-070"
    },
    {
        id: 2,
        nome: "Aline",
        whats: "1966553322",
        email: "aline@gmail.com",
        cep: "13560-060"
    },
    {
        id: 3,
        nome: "Leandro",
        whats: "1955889977",
        email: "leandro@gmail.com",
        cep: "13560-080"
    }
];

// Função buscarUsuario

async function buscarUsuario(id) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const usuario = usuarios.find((usuario) => usuario.id === id);

            if (usuario) {
                resolve(usuario);
            }

            else {
                reject("Usuário não encontrado!");
            }
        }, 1000)
    })
}

// Transformando em Módulo

module.exports = {
    buscarUsuario
};