const historicoMensagens = [
    {
        "id" : "1",
        "usuario" : "Lucas",
        "texto" : "Seja Bem Vindo, Lucas!"
    },
        {
        "id" : "2",
        "usuario" : "Maria",
        "texto" : "Seja Bem Vindo, Maria!"
    }
];

const conteudoSalvar = JSON.stringify(historicoMensagens, null, 2);

console.log(conteudoSalvar)
console.log('Tipo da variável:', typeof conteudoSalvar);

const jsonValido = '[{"id": 10, "usuario": "Lucas", "texto": "Teste"}]';

JSON.parse(jsonValido);

const jsonQuebrado = '[{ id: 10, quebrado: sim ';

try {
    JSON.parse(jsonQuebrado);
} catch (erro) {
    console.error('Alerta: JSON corrompido! Detalhes:', erro.message);
}
