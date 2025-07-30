function sortear() {
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    let numerosSorteados = [];

    if (de > ate || quantidade >= (ate - de +1)) {
        alert('Parece que você colocou um valor inválido, por favor tente outra vez');
        document.getElementById('quantidade').value = '';
        document.getElementById('de').value = '';
        document.getElementById('ate').value = '';
    } else {

        while (numerosSorteados.length < quantidade) {
            let numero = gerarNumeroAleatorio(ate, de);
            if (!numerosSorteados.includes(numero)) {
                numerosSorteados.push(numero);
            }
        }

        if (numerosSorteados.length == quantidade) {
            exibirTextoNaTela(numerosSorteados);
            
        }
        habilitarBotao();
    }

    

}

function gerarNumeroAleatorio(max, min) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function exibirTextoNaTela(listaDeNumerosSorteados) {
    let textoSubtitulo = document.getElementById('resultado');
    let palavraPlural = listaDeNumerosSorteados.length > 1? 'Números sorteados foram:' : 'O número sorteado foi:';
    textoSubtitulo.innerHTML = `<label class="texto__paragrafo">${palavraPlural}  ${listaDeNumerosSorteados}</label>`;
}

function habilitarBotao() {
    let botaoReiniciar = document.getElementById('btn-reiniciar');
    botaoReiniciar.classList.remove('container__botao-desabilitado');
    botaoReiniciar.classList.add('container__botao');
    botaoReiniciar.disabled = false;
    
}

function desabilitarBotao() {
    let botaoReiniciar = document.getElementById('btn-reiniciar');
    botaoReiniciar.classList.remove('container__botao');
    botaoReiniciar.classList.add('container__botao-desabilitado');
    botaoReiniciar.disabled = true;
    
}

function reiniciar() {
    desabilitarBotao();
    exibirTextoNaTela('nenhum até agora');
    const quantidade = document.getElementById('quantidade');
    const de = document.getElementById('de');
    const ate = document.getElementById('ate');

    quantidade.value = '';
    de.value = '';
    ate.value = '';
    
}
