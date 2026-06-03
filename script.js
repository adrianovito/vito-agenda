const form = document.getElementById('formContato');
const corpoTabela = document.querySelector('#tabelaContatos tbody');

form.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const inputNome = document.getElementById('nome');
    const inputTelefone = document.getElementById('telefone');

    // Cria a linha da tabela
    const novaLinha = document.createElement('tr');
    
    // Cria e preenche a célula do Nome
    const celulaNome = document.createElement('td');
    celulaNome.textContent = inputNome.value;
    
    // Cria e preenche a célula do Telefone
    const celulaTelefone = document.createElement('td');
    celulaTelefone.textContent = inputTelefone.value;

    // Anexa as células dentro da linha
    novaLinha.appendChild(celulaNome);
    novaLinha.appendChild(celulaTelefone);

    // Anexa a linha pronta no corpo da tabela visível
    corpoTabela.appendChild(novaLinha);

    // Reseta o formulário
    inputNome.value = '';
    inputTelefone.value = '';
    inputNome.focus();
});