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


const categorias = [
  "Todos",
  "Favoritos",
  ...new Set(snippets.map((item) => item.tag)),
];
const salvos = localStorage.getItem("snippets");

let estadoSnippets = salvos ? JSON.parse(salvos) : [...snippets];
let categoriaAtual = "Todos";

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

if (salvos) {
  estadoSnippets = JSON.parse(salvos);
} else {
  estadoSnippets = snippets;
}

const lidarComBusca = (e) => {
  const termo = e.target.value.toLowerCase();
  const filtradas = categorias.filter((cat) =>
    cat.toLocaleLowerCase().includes(termo),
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
  const snippet = snippets.find((item) => item.id === id);

  if (botao.dataset.action === "copiar") {
    navigator.clipboard.writeText(snippet.codigo);
    botao.textContent = "Copiado!";
    setTimeout(() => {
      botao.textContent = "Copiar";
    }, 1500);
  }
  if (botao.dataset.action === "favoritar") {
    snippet.favorito = !snippet.favorito;
    renderizarComFiltro();
  }
  if (botao.dataset.action === "deletar"){
    deletarSnippet(id);
  }
};

const deletarSnippet = (id) => {
  estadoSnippets = estadoSnippets.filter((snippet) => snippet.id !== id);
  localStorage.setItem('snippets', JSON.stringify(estadoSnippets));
  renderizarComFiltro()
}

btnDropdown.addEventListener("click", (e) => {
  dropdownMenu.classList.toggle("oculto");
});
container.addEventListener("click", lidarComCliqueContainer);
filtros.addEventListener("click", lidarComFiltro);
buscarCategoria.addEventListener("input", lidarComBusca);
adicionarSnippet.addEventListener("click", () => {
  modalSnippet.showModal();
})
fecharModal.addEventListener("click", () => {
  modalSnippet.close();
})
formularioCard.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = formularioCard.querySelector("#nome-snippet").value;
  const tag = formularioCard.querySelector("#tag-snippet").value;
  const conteudo = formularioCard.querySelector("#conteudo-snippet").value;

  const novoSnippet = {
    id: Date.now(),
    titulo: nome,
    tag: tag,
    codigo: conteudo,
    favorito: false
  }
  estadoSnippets.push(novoSnippet);
  localStorage.setItem('snippets', JSON.stringify(estadoSnippets));
  renderizarSnippets(estadoSnippets);
  console.log(novoSnippet);
  formularioCard.reset();
})
renderizarSnippets(estadoSnippets);
renderizarFiltros(categorias);
