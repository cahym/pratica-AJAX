document.addEventListener("DOMContentLoaded", function(){
    const botao = document.getElementById("btnEnviar");
    botao.addEventListener("click", enviarRequisicao);
});

function enviarRequisicao() {
    const nome = document.getElementById("nome").value;
    const respostaDiv = document.getElementById("resposta");

    fetch("mensagem?nome=" + encodeURIComponent(nome))
        .then(response => {
            if (!response.ok) {
                throw new Error("Erro na resposta: " + response.status);
            }
            return response.text();
        })
        .then(data => {
            respostaDiv.innerText = data;
        })
        .catch(error => {
            respostaDiv.innerText = "Ocorreu um erro: " + error.message;
        });
}

