# Como usar a skill no portal-supply-chain

O portal tem **workbook próprio**, versionado no repositório, e ele manda no visual. Esta pasta não traz tokens, CSS nem bundle: só diz onde ler e o que a skill continua fazendo. Valores copiados para cá envelheceriam; o repositório tem teste-guarda que mantém o workbook e o código iguais.

## Leia no repositório do portal antes de montar a tela

Na ordem, a partir da raiz do repositório (`origin/main` ou a branch em uso):

1. `.ai/README.md` e `.ai/context/projeto.md` — visão geral do portal.
2. `.ai/context/tokens.md` — tokens oficiais (a fonte única; o arquivo de código é `src/tema/tokens.css`).
3. `.ai/context/workbook-css.md` — classes, escopo de CSS e sobrescritas do PrimeReact.
4. `.ai/context/workbook-componentes.md` — componentes compartilhados.
5. `.ai/context/workbook-telas.md` — modelos de tela e como compor uma tela.
6. `.ai/context/workbook-menu.md` — menu em três níveis (Macroárea > Setor > Tela).
7. `.ai/rules/tela-nova.md` e `.ai/rules/desenvolvimento.md` — checklist de tela nova.

Se o repositório não estiver disponível ou algum desses arquivos não existir na versão que você tem, diga isso na resposta e pergunte ao usuário. Não use valores de memória.

## O que o workbook decide (a skill não discute)

- Toda tela tem um **modelo por trás** (`src/components/Modelos`: `ModeloRelatorio`, `ModeloPainel`, `ModeloFormulario`, sobre o `EsqueletoTela`) e o CSS próprio da tela por cima, escopado.
- Cores da base da interface vêm dos tokens; gráficos e indicadores podem ser coloridos livremente.
- A tela se registra em `telas.ts` e entra no menu pela hierarquia Macroárea > Setor > Tela.

## O que a skill faz aqui

- **Protótipo em artefato:** monte com os tokens de `.ai/context/tokens.md` declarados em `:root`, seguindo a estrutura de região do modelo escolhido (cabeçalho, filtros, ajuda, indicadores, estado, conteúdo, rodapé). Não cole o bundle de outro design system.
- **Checklist e autorrevisão:** Nielsen, Gestalt, dados fictícios, estados e o formato de autorrevisão da skill valem normalmente. Use a variante "sistema interno" (`references/sistemas-internos.md`).
- **Revisão de tela pronta:** compare com o workbook e aponte desvio de token, classe, modelo ou registro de menu como pendência.
- Na autorrevisão, escreva `(sistema interno: portal-supply-chain, workbook)` e liste em "Para validar com UX" o que o workbook não cobre (componente inexistente, token novo).

## Não faça

- Aproximar cores, fontes ou espaçamentos "parecidos" com os da Central CLAMED ou de outro produto.
- Propor troca da cor de marca, do tema do PrimeReact ou da estrutura do menu: são decisões do workbook, já tomadas.
- Gravar nesta pasta valores do workbook. Se precisar deles offline, gere um snapshot datado à parte, com o aviso de que a fonte é o repositório.
