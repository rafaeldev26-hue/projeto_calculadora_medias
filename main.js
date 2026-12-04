// le o formulário e jogo ele numa constante
const form = document.getElementById('form-atividade');

// idem para as imagens
const imgAprovado = '<img src="./images/aprovado.png" alt="emoji festejando"/>'
const imgReprovado = '<img src="./images/reprovado.png" alt="emoji decepcionado"/>';

// constante que armazena as atividades e as notas num array
const atividades = [];
const notas = [];

// ??
const spanAprovado = '<span class="resultado aprovado">Aprovado</span>';
const spanReprovado = '<span class="resultado reprovado">Reprovado</span>';

// permite o usuário pré-determinar a nota mínima, já convertendo para número
const notaMinima = parseFloat(prompt('Digite a nota mínima:'));

// cria linhas em branco
let linhas = '';

// acão quando aperta o botão 
// o function (e) + e.prevent etc é para que a tela não seja atualizada
form.addEventListener('submit', function(e) {
    e.preventDefault();

    // chama as functions
    adicionaLinha();
    atualizaTabela();
    atualizaMediaFinal();
})

// cria a function de add linhas
function adicionaLinha () {
    
    // le o input do usuário
    const inputNomeAtividade = document.getElementById('nome-atividade');
    const inputNotaAtividade = document.getElementById('nota-atividade');

    // verifica se a atividade consta no array
    if (atividades.includes(inputNomeAtividade.value)) {
        alert(`A atividade ${inputNomeAtividade.value} já foi inserida`);
    } else {
        // adiciona e armazena o input do usuário no array e converte a nota em número
        atividades.push(inputNomeAtividade.value);
        notas.push(parseFloat(inputNotaAtividade.value));
    
        // teste de leitura
        // alert(`Atividade: ${inputNomeAtividade.value} - Nota ${inputNotaAtividade.value}`)
    
        // aqui abre a tag <tr> do html e diz o que vai receber, eliminando a tag <tr> escrita via html
        let linha = '<tr>';
    
        // cria as colunas com os inputs do usuário
        linha += `<td>${inputNomeAtividade.value}</td>`;
        linha += `<td>${inputNotaAtividade.value}</td>`;
    
        // abaixo um IF/ELSE de forma curta: if usamos o interrogacão e o else usamos os dois pontos
        linha += `<td>${inputNotaAtividade.value >= notaMinima ? imgAprovado : imgReprovado}</td>`;
    
        //aqui fecha a tag <tr> do html
        linha += '</tr>';
    
        // permite acrescentar linha na tabela mantendo o que já foi escrito
        linhas += linha

    }


    // limpa o input do usuário
    inputNomeAtividade.value = '';
    inputNotaAtividade.value = '';
}

// function para atualizar a tabela
function atualizaTabela() {
    
    // aqui é onde ele inputa no corpo da tabela
    const corpoTabela = document.querySelector('tbody');
    corpoTabela.innerHTML = linhas;
}

// function para atualizar da média final
function atualizaMediaFinal() {
    const mediaFinal = calculaMediaFinal()

    // escreve na tabela do html
    document.getElementById('media-final-valor').innerHTML = mediaFinal.toFixed(2);
    document.getElementById('media-final-resultado').innerHTML = mediaFinal >= notaMinima ? spanAprovado : spanReprovado;
}

// function para calcular a média final
function calculaMediaFinal() {

    // variável que armazena a soma das notas do array/digitadas
    let somaDasNotas = 0;

    // laco para ir somando as notas do array
    for (let i = 0; i < notas.length; i++) {
        somaDasNotas += notas[i];
    }

    // soma das notas dividido pela quantidade de notas
    return somaDasNotas / notas.length;
}
