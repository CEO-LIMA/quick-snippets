import { snippets } from "./data.js";

const container = document.getElementById("snippets-container");
const filtros = document.getElementById("filtros-container");

export const renderizarSnippets = (lista = snippets) => {
  container.innerHTML = "";

  lista.forEach((snippet) => {
    const card = document.createElement("article");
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
        <button type="button" data-action="editar">✎</button>
        <button type="button" data-action="favoritar">${snippet.favorito ? "★" : "☆"}</button>
      </div>
    `;

    container.appendChild(card);
  });

  // Sempre adiciona o Slot de Carta Vazia no final do tabuleiro (ou sozinho se lista.length === 0)
  const slotCriacao = document.createElement("div");
  slotCriacao.classList.add("empty-card");
  slotCriacao.dataset.action = "novo-snippet";

  slotCriacao.innerHTML = `
    <span class="empty-icon">+</span>
    <h3>${lista.length === 0 ? "Nenhum card aqui" : "Novo Snippet"}</h3>
    <p>${
      lista.length === 0
        ? "Seu deck está vazio. Clique aqui para criar sua primeira carta."
        : "Clique neste slot para adicionar um novo trecho de código ao deck."
    }</p>
    <button type="button" data-action="novo-snippet">+ Criar Snippet</button>
  `;

  container.appendChild(slotCriacao);
};

export const renderizarFiltros = (listaCategorias) => {
  filtros.innerHTML = "";

  listaCategorias.forEach((categoria) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = categoria;
    btn.dataset.categoria = categoria;
    filtros.appendChild(btn);
  });
  
};
