function calcularMedia(notas){
    const media = notas.reduce((acumulador, atual) => acumulador + atual, 0);
    return media / notas.length;
};

function verificarSituacao(media){
    if (calcularMedia(aluno.notas)>=7){
        return ("Aprovado!");
    }else if (calcularMedia(aluno.notas)<5){
        return ("Reprovado!");
    }else{
        return ("Recuperação!");
    }
};

module.exports= verificarSituacao;