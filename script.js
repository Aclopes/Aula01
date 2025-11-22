let cardcontainer = document.querySelector(".card-container");
let dados = []

async function iniciarBusca() {
    let reposta = await fetch("data.json");
    dados = await reposta.json();
    console.log(dados);
    renderizarCards(dados);    
}

function renderizarCards(dadosParaRenderizar) {
    // Limpa os cards existentes antes de renderizar novos
    cardcontainer.innerHTML = "";

    for (let dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.ano}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba Mais</a>`;
        cardcontainer.appendChild(article);
    }
}

function realizarBusca() {
    let termoBusca = document.querySelector("#campo-busca").value.toLowerCase();

    if (termoBusca) {
        let dadosFiltrados = dados.filter(dado => 
            dado.nome.toLowerCase().includes(termoBusca) || 
            dado.descricao.toLowerCase().includes(termoBusca)
        );
        renderizarCards(dadosFiltrados);
    } else {
        // Se a busca estiver vazia, mostra todos os dados
        renderizarCards(dados);
    }
}

document.addEventListener("DOMContentLoaded", iniciarBusca);