// Array inicial das tecnologias
let minhasTecnologias = ["JavaScript", "HTML", "CSS"];

// Carrega dados do localStorage se disponível
function carregarDados() {
    const dados = localStorage.getItem('minhasTecnologias');
    if (dados) {
        minhasTecnologias = JSON.parse(dados);
    }
}

// Salva dados no localStorage
function salvarDados() {
    localStorage.setItem('minhasTecnologias', JSON.stringify(minhasTecnologias));
}

// Função para carregar a interface
function carregarInterface() {
    let listaHtml = document.getElementById("listaNaTela");
    listaHtml.innerHTML = ""; // Limpa a tela para não duplicar

    for (let i = 0; i < minhasTecnologias.length; i++) {
        let li = document.createElement("li");
        li.className = "item-tech";
        li.innerHTML = `
            ${minhasTecnologias[i]} 
            <button onclick="removerItem(${i})" class="btn-delete">Remover</button>
        `;
        listaHtml.appendChild(li);
    }
}

// Adicionar novo item
function adicionarItem() {
    let input = document.getElementById("novoItem");
    let valor = input.value.trim();
    
    if (valor === "") {
        alert("Por favor, digite uma tecnologia!");
        return;
    }
    
    minhasTecnologias.push(valor);
    input.value = "";
    salvarDados();
    carregarInterface();
}

// Remover item pelo índice
function removerItem(indice) {
    if (confirm(`Remover ${minhasTecnologias[indice]}?`)) {
        minhasTecnologias.splice(indice, 1);
        salvarDados();
        carregarInterface();
    }
}

// Função para atualizar contador
function atualizarContador() {
    document.getElementById('contadorNum').textContent = minhasTecnologias.length;
}

// Chamar após mudanças
function atualizarContadorGlobal() {
    atualizarContador();
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    carregarDados();
    carregarInterface();
    atualizarContador();
});

// Atualizar adicionarItem para usar contador
function adicionarItem() {
    let input = document.getElementById("novoItem");
    let valor = input.value.trim();
    
    if (valor === "") {
        alert("Por favor, digite uma tecnologia!");
        return;
    }
    
    minhasTecnologias.push(valor);
    salvarDados();
    carregarInterface();
    input.value = "";
    atualizarContadorGlobal();
}

// Atualizar removerItem para usar contador
function removerItem(indice) {
    if (confirm(`Remover "${minhasTecnologias[indice]}"?`)) {
        minhasTecnologias.splice(indice, 1);
        salvarDados();
        carregarInterface();
        atualizarContadorGlobal();
    }
}

