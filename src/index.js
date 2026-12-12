import { snippets } from "./data.js";
import { renderizarSnippets, renderizarFiltros } from "./render.js";

const container = document.getElementById("snippets-container");
const filtros = document.getElementById("filtros-container");
const btnDropdown = document.getElementById("btn-dropdown");
const dropdownMenu = document.getElementById("dropdown-menu");
const buscarCategoria = document.getElementById("busca-categoria");
const adicionarSnippet = document.getElementById("adicionar-snippet");
const modalSnippet = document.getElementById("modal-snippet");
const formularioCard = document.getElementById("formulario-do-card");
const fecharModal = document.getElementById("fechar-modal");

// 1. Referências dos campos do formulário
const inputTitulo = document.getElementById("nome-snippet");
const inputTag = document.getElementById("tag-snippet");
const textareaConteudo = document.getElementById("conteudo-snippet");

const categorias = [
  "Todos",
  "Favoritos",
  ...new Set(snippets.map((item) => item.tag)),
];

const salvos = localStorage.getItem("snippets");
let estadoSnippets = salvos ? JSON.parse(salvos) : [...snippets];
let categoriaAtual = "Todos";
let idEmEdicao = null;

// 2. Prepara o modal para edição
const prepararEdicao = (id) => {
  const snippetEncontrado = estadoSnippets.find(
    (snippet) => snippet.id === Number(id)
  );
  if (!snippetEncontrado) return;

  idEmEdicao = Number(id);
  inputTitulo.value = snippetEncontrado.titulo;
  inputTag.value = snippetEncontrado.tag;
  textareaConteudo.value = snippetEncontrado.codigo;
  modalSnippet.showModal();
};

const renderizarComFiltro = () => {
  let filtrados;

  if (categoriaAtual === "Todos") {
    filtrados = estadoSnippets;
  } else if (categoriaAtual === "Favoritos") {
    filtrados = estadoSnippets.filter((card) => card.favorito);
  } else {
    filtrados = estadoSnippets.filter((card) => card.tag === categoriaAtual);
  }
  renderizarSnippets(filtrados);
};

const lidarComBusca = (e) => {
  const termo = e.target.value.toLowerCase();
  const filtradas = categorias.filter((cat) =>
    cat.toLocaleLowerCase().includes(termo)
  );
  renderizarFiltros(filtradas);
};

const lidarComFiltro = (e) => {
  const botaoClick = e.target.closest("button");
  if (!botaoClick) return;

  const categoriaClicada = botaoClick.dataset.categoria;
  categoriaAtual = categoriaClicada;
  renderizarComFiltro();
  btnDropdown.textContent = `Filtrar: ${categoriaClicada}`;
  dropdownMenu.classList.toggle("oculto");
};

const lidarComCliqueContainer = (e) => {
  const botao = e.target.closest("[data-action]");
  if (!botao) return;

  const card = botao.closest("[data-id]");
  const id = Number(card.dataset.id);
  // 3. Busca sempre no estado atual, não no data.js estático
  const snippet = estadoSnippets.find((item) => item.id === id);

  if (botao.dataset.action === "copiar") {
    navigator.clipboard.writeText(snippet.codigo);
    botao.textContent = "Copiado!";
    setTimeout(() => {
      botao.textContent = "Copiar";
    }, 1500);
  }

  if (botao.dataset.action === "favoritar") {
    snippet.favorito = !snippet.favorito;
    localStorage.setItem("snippets", JSON.stringify(estadoSnippets));
    renderizarComFiltro();
  }

  if (botao.dataset.action === "editar") {
    prepararEdicao(id);
  }

  if (botao.dataset.action === "deletar") {
    deletarSnippet(id);
  }
};

const deletarSnippet = (id) => {
  estadoSnippets = estadoSnippets.filter((snippet) => snippet.id !== id);
  localStorage.setItem("snippets", JSON.stringify(estadoSnippets));
  renderizarComFiltro();
};

btnDropdown.addEventListener("click", () => {
  dropdownMenu.classList.toggle("oculto");
});

container.addEventListener("click", lidarComCliqueContainer);
filtros.addEventListener("click", lidarComFiltro);
buscarCategoria.addEventListener("input", lidarComBusca);

adicionarSnippet.addEventListener("click", () => {
  idEmEdicao = null;
  formularioCard.reset();
  modalSnippet.showModal();
});

fecharModal.addEventListener("click", () => {
  idEmEdicao = null;
  formularioCard.reset();
  modalSnippet.close();
});

// 4. Salva edição OU cria novo snippet
formularioCard.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = inputTitulo.value;
  const tag = inputTag.value;
  const conteudo = textareaConteudo.value;

  if (idEmEdicao !== null) {
    estadoSnippets = estadoSnippets.map((item) => {
      if (item.id === idEmEdicao) {
        return {
          ...item,
          titulo: nome,
          tag: tag,
          codigo: conteudo,
        };
      }
      return item;
    });
    idEmEdicao = null;
  } else {
    const novoSnippet = {
      id: Date.now(),
      titulo: nome,
      tag: tag,
      codigo: conteudo,
      favorito: false,
    };
    estadoSnippets.push(novoSnippet);
  }

  localStorage.setItem("snippets", JSON.stringify(estadoSnippets));
  formularioCard.reset();
  modalSnippet.close();
  renderizarComFiltro();
});

// 5. Renderização inicial no escopo raiz
renderizarComFiltro();
renderizarFiltros(categorias);