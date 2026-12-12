# QuickSnippets

Aplicação web para salvar, organizar e copiar trechos de código e comandos do dia a dia direto no navegador, sem depender de backend.

## O que faz

- Cria, edita, favorita e apaga snippets usando `<dialog>` nativo do HTML.
- Salva tudo no `localStorage` para não perder os cards ao fechar a aba.
- Filtra por categoria (incluindo favoritos) e busca tags em tempo real.
- Copia o código para a área de transferência com um clique.

## Estrutura

- `src/data.js`: card inicial de exemplo para o primeiro acesso.
- `src/render.js`: monta os cards, o slot de criação e os botões de filtro na tela.
- `src/index.js`: controla o estado da aplicação, eventos e persistência no `localStorage`.

## O que pratiquei nesse projeto

- **Delegação de eventos:** em vez de adicionar `addEventListener` em cada botão de cada card, centralizei os cliques no container principal usando `data-action` e `closest()`.
- **Estado centralizado:** todas as ações alteram o array `estadoSnippets` primeiro (com `.map()` e `.filter()`), sincronizam com o `localStorage` e só depois re-renderizam a tela.
- **UX de primeiro acesso:** adicionei um card de exemplo e um slot tracejado no grid para deixar claro como criar novos itens.

## Como rodar

Por usar ES Modules (`type="module"`), abra com um servidor local (como o Live Server no VS Code) apontando para `index.html`.
