// Selecionando os elementos do HTML usando os IDs
const botaoCriar = document.getElementById('btn-criar');
const inputPergunta = document.getElementById('input-pergunta');
const inputResposta = document.getElementById('input-resposta');
const containerCartoes = document.getElementById('container-cartoes');

// Função que adiciona o flashcard na tela
botaoCriar.addEventListener('click', function() {
    const textoPergunta = inputPergunta.value;
    const textoResposta = inputResposta.value;

    // Validação simples para não criar cartões vazios
    if (textoPergunta === '' || textoResposta === '') {
        alert('Por favor, preencha a pergunta e a resposta!');
        return;
    }

    // Criando o elemento HTML do cartão
    const novoCartao = document.createElement('div');
    novoCartao.classList.add('cartao');
    novoCartao.innerText = textoPergunta; // Começa mostrando a pergunta

    // Estado interno para saber se está mostrando a resposta
    let mostrandoResposta = false;

    // Evento de clique no cartão para "girar" (mudar o texto)
    novoCartao.addEventListener('click', function() {
        if (mostrandoResposta) {
            novoCartao.innerText = textoPergunta;
            novoCartao.style.borderColor = '#8257e5'; // Cor original
        } else {
            novoCartao.innerText = textoResposta;
            novoCartao.style.borderColor = '#04d361'; // Muda de cor ao revelar a resposta
        }
        mostrandoResposta = !mostrandoResposta; // Inverte o estado
    });

    // Coloca o novo cartão dentro do container na página
    containerCartoes.appendChild(novoCartao);

    // Limpa os campos de digitação
    inputPergunta.value = '';
    inputResposta.value = '';
});