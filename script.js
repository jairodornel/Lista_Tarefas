
let listaaa = document.getElementById('listaa'); 

function renderizarTarefa(texto) {
    const novoItem = document.createElement('li');
    const spann = document.createElement('span');
    spann.innerText = texto;
    novoItem.appendChild(spann);

    // ... aqui vai todo o código dos botões (concluir, editar, remover) que você já fez ...
    // Concluir 
const btnconclu = document.createElement('button');
btnconclu.classList.add('l') 
btnconclu.innerHTML = '<i>&#10003</i>'; // O navegador entende o ícone aqui 
novoItem.appendChild(btnconclu)  

btnconclu.addEventListener('click', function() {
    spann.classList.toggle('ris');  // O toggle é a ferramenta de "inversão". Se algo está A, vira B. Se está B, volta para A.
    salvar(); 
});

// Editar 
const btnedit = document.createElement('button');
btnedit.classList.add('l') 
btnedit.innerHTML = '<i>&#x270F</i>'; // O navegador entende o ícone aqui 
novoItem.appendChild(btnedit)  

btnedit.addEventListener('click', function() {
    if (spann.contentEditable === 'false' || spann.contentEditable === 'inherit') {
        // Entra no modo de edição
        spann.contentEditable = true;
        btnedit.innerHTML = '<i>&#128190;</i>'; // Ícone de salvar 💾
        spann.focus(); // Coloca o cursor no texto automaticamente
    } else {
        // Sai do modo de edição e salva
        spann.contentEditable = false;
        btnedit.innerHTML = '<i>&#x270F</i>'; // Volta para o lápis 
        salvar(); 
    }

});

// Remover 
const btnRemover = document.createElement('button');
btnRemover.classList.add('l');
btnRemover.innerHTML = '<i>&#x2716;</i>'; // O navegador entende o ícone aqui 
novoItem.appendChild(btnRemover)  


btnRemover.addEventListener('click', function() {
    novoItem.remove(); // Remove o item da lista
    salvar(); 
});


listaaa.appendChild(novoItem); 
salvar(); 
document.getElementById('tare').value= '' 

}

function salvar() {
    let tarefas = [];
    let pegar = document.querySelectorAll('#listaa span'); // Usando o ID correto do seu HTML

    pegar.forEach(function(span) {
        tarefas.push(span.innerText); // 1. Guarda o texto no array
    });

    // 2. Transforma o array em string e salva no "gaveteiro" do navegador
    localStorage.setItem('minhasTarefas', JSON.stringify(tarefas));
}

function adicionar() {
    let entrada = document.getElementById('tare').value;
    if (entrada.trim() !== "") {
        renderizarTarefa(entrada); // Chama o molde
        document.getElementById('tare').value = '';
        salvar(); // Salva no localStorage
    } else {
        alert("Digite uma tarefa válida!");
    }
}

function carregarTarefas() {
    // 1. Busca a string no "gaveteiro"
    let dados = localStorage.getItem('minhasTarefas');

    // 2. Verifica se existe algo salvo
    if (dados) {
        // 3. Transforma a string de volta em um Array
        let listaSalva = JSON.parse(dados);

        // 4. Para cada tarefa do array, chama o nosso "molde"
        listaSalva.forEach(function(tarefaTexto) {
            renderizarTarefa(tarefaTexto); 
        });
    }
}

// Chamamos a função assim que o script carregar
carregarTarefas();




