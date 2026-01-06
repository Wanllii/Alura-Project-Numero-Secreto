// let titulo = document.querySelector('h1');
// titulo.innerHTML = 'Jodo Do Número Secreto';
// let paragrafo = document.querySelector('p');
// paragrafo.innerHTML = 'Escolha um número entre 1 e 10';
let listaDeNumerosSorteados = [];
let numeroLimiteDeNumerosSorteaveis = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;





mensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        let pluralOuSingular = tentativas == 1 ? 'tentativa' : 'tentativas';
        exibirTextoModificado('h1', 'Acertou!!');
        exibirTextoModificado('p', `Parabéns, você descobriu o Número Secreto em ${tentativas} ${pluralOuSingular}`);
        ativarBotaoReiniciar();
    } else {
        if (chute > numeroSecreto) {
            limparInput();
            exibirTextoModificado('h1', 'Boa Tentativa, Mas');
            exibirTextoModificado('p', 'O número secreto é menor');
        } else {
            limparInput();
            exibirTextoModificado('h1', 'Boa Tentativa, Mas');
            exibirTextoModificado('p', 'O número secreto é maior');
        }
        tentativas++;
    }
}

function mensagemInicial() {
    exibirTextoModificado('h1', 'Jogo Do Número Secreto');
    exibirTextoModificado('p', `Escolha um número entre 1 e ${numeroLimiteDeNumerosSorteaveis}`);
}

function numeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimiteDeNumerosSorteaveis + 1);
    let quantidadeDeNumerosSorteados = listaDeNumerosSorteados.length;

    if (quantidadeDeNumerosSorteados >= numeroLimiteDeNumerosSorteaveis) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return numeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        return numeroEscolhido;
    }
}

function exibirTextoModificado(tag, texto) {
    let textoModificado = document.querySelector(tag);
    textoModificado.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function limparInput() {
    chute = document.querySelector('input').value = '';
}

function ativarBotaoReiniciar() {
    document.getElementById('reiniciar').removeAttribute('disabled');
}

function reiniciarJogo() {
    numeroSecreto = numeroAleatorio();
    tentativas = 1;
    mensagemInicial();
    limparInput();
}
