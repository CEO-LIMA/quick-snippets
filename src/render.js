import { snippets } from "./data.js";

const container = document.getElementById("snippets-container")
const filtros = document.getElementById("filtros-container");


export const renderizarSnippets = (lista = snippets) => {
    container.innerHTML = "";

    if(lista.length === 0){
        container.innerHTML = `<p class="mensagem-vazia">Nenhum snippet por aqui ainda.</p>`
        return;
    }

    lista.forEach((snippet) => {
        const card =document.createElement("article");
        card.classList.add("snippets-card");
        card.dataset.id = snippet.id;

        card.innerHTML = `
            <div class="card-header">
                <h3>${snippet.titulo}</h3>
                <span class="tag">${snippet.tag}</span>
            </div>
            <pre><code>${snippet.codigo}</code></pre>
            <div class="acoes">
                <button type="button" data-action="copiar">Copiar</button>
                <button type="button" data-action="deletar">Deletar</button>
                <button type="button" data-action="editar">&#9998</button>
                <button type="button" data-action="favoritar">
                    ${snippet.favorito ? "★" : "☆"}
                </button>
            </div>
        `;
        container.appendChild(card);
    });
};

export const renderizarFiltros = (categorias) => {
    filtros.innerHTML = "";

    categorias.forEach((categoria) => {
        const button = document.createElement("button")
        button.dataset.categoria = categoria;
        button.textContent = categoria;

        filtros.appendChild(button);

    });
};