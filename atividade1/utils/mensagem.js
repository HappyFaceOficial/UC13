const mensagem = require("../aluno");


function mostrarMensagem(aluno){
    return `${aluno.nome} esta ${mensagem(aluno)}`
};

module.exports=mostrarMensagem