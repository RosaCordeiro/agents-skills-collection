# Como usar o design system da Central CLAMED nos protótipos

Leia `README.md` (guia da marca: princípios, tom de voz, cores, tipografia, layout e padrões) e `componentes.md` antes de montar a tela. A API de cada componente está em `index.d.ts`.

## Versão mais recente

A fonte oficial é o design system publicado em https://claude.ai/code/artifact/7da53ee2-ec97-43b2-bcf0-dd255da198ca. Se a ferramenta de artefatos estiver disponível, leia o `project/README.md` dele com a ação "read" antes de começar; se algo divergir da cópia desta pasta, a versão publicada vale. Sem acesso, use esta cópia.

## Montagem do protótipo (um único arquivo HTML)

1. No `<head>`: Google Fonts de **Poppins** (600, 700) e **Inter** (400, 600, 700).
2. React 18 por script UMD com versão fixa, antes do bundle:
   `https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js` e
   `https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js`.
3. Cole **inteiros**, nesta ordem: `tokens.css` e `bundle.css` num `<style>`, depois `bundle.js` num `<script>`. Não reescreva nem "aproxime" esses arquivos.
4. Monte a tela com `React.createElement` usando os componentes de `window.CentralCLAMED` (Button, IconButton, TextField, Tag, StatusBadge, Tabs, Toast, Modal, ConfirmDialog, Card, DataTable, Pagination, SidebarNav).
5. Estilos novos só com as variáveis do `tokens.css` (`var(--primary)`, `var(--space-lg)`...) e as classes de texto `.t-h1`, `.t-body` etc. Nada de cor, fonte ou espaçamento solto.

## Limites do bundle (conferidos num protótipo real)

- O `<link>` do Google Fonts no `<head>` é obrigatório: o `@import` da primeira linha do `bundle.css` é ignorado quando vem depois do `tokens.css` no mesmo `<style>`.
- `TextField` é não controlado (`defaultValue`, sem `onChange`). Passe um `id` e leia o valor pelo DOM (`document.getElementById(id).value`); para reagir à digitação, escute `onInput` num elemento pai. Erro e dica (`error`, `hint`) funcionam e o texto digitado se mantém ao renderizar de novo.
- `Pagination` só desenha; não tem clique. Para paginar de verdade, monte a navegação com as classes `cc-pages` e `cc-page` (`aria-current="page"` na atual) e registre na autorrevisão.
- `Tabs` guarda a aba ativa por dentro; `Modal` e `ConfirmDialog` não trazem overlay nem tratam Esc: envolva-os num contêiner de overlay seu, com cor declarada em `:root` (e registre o token novo em "Para validar com UX").
- Botão primário com `action-strong` e perigo com `feedback-danger` exigem sobrescrever `.cc-btn-primary` e `.cc-btn-danger` no seu CSS.
- O bundle usa 13px e 15px em alguns textos (toast, menu). Não reescreva o bundle: registre na autorrevisão.

## Regras que vêm do design system

- Estrutura da tela: `SidebarNav` à esquerda + conteúdo sobre `canvas` (título `h1`, subtítulo `body` em `muted-foreground`, abas se houver, cards empilhados).
- 24px entre blocos e 16px entre título e conteúdo.
- Tela de gerenciamento = `Tabs` + `Card` com filtros + `DataTable` + `Pagination`, com editar/excluir por linha via `IconButton`.
- Adicionar/editar = `Modal` com `TextField`. Excluir = `ConfirmDialog` (pergunta + consequência) seguido de `Toast` de sucesso.
- Contraste em telas novas: botão primário com `action-strong` em vez de `action`, e botão de excluir com fundo `feedback-danger` (ver tabela de contraste no README).
- A assistente de IA se chama **Atena**.
- Se o protótipo precisar de um componente que não existe, monte com os tokens e registre na autorrevisão em "Para validar com UX".
- Campo com botão ao lado (buscar, finalizar, aplicar): coloque o label acima e o input e o botão numa mesma linha flex (`align-items: stretch`, botão com altura `--input-height`), com a mensagem de ajuda ou erro abaixo da linha. Nunca alinhe o botão com deslocamento fixo (padding-top), porque a altura do label muda com a fonte carregada e o botão sai desalinhado.
- Seletor de estados do protótipo (quando houver) fica numa linha própria acima do título, nunca sobreposto ao conteúdo.
- Tabelas largas: confira a tela em 1024px. Esconda colunas secundárias abaixo de 1280px e mantenha a coluna de ação sempre visível.
