# Componentes — Central CLAMED

API completa em `index.d.ts`. Os componentes ficam em `window.CentralCLAMED` (bundle.js, React 18).

## Button

Botão de ação com altura de 36px, texto 14px e raio de 8px, como definido no Design QA.

Use `primary` para a ação principal da tela ou do modal (uma por contexto), `secondary` para Cancelar e ações neutras, `danger` só para confirmar exclusão e `ghost` para ações de baixa ênfase dentro de cards. Rótulos com verbo no infinitivo e só a primeira letra maiúscula: "Adicionar", "Salvar alterações", "Ver mais publicações".

Em modais, Cancelar fica à esquerda e a ação principal à direita. No modal de exclusão os botões ficam empilhados, com Excluir em cima (`size="lg"`, `block`).

Acessibilidade: o verde `action` com texto branco dá 3,65:1 e não passa AA para 14px. Em telas novas, troque o fundo do primário para `action-strong` (5,6:1).

## Card

Card de seção: o contêiner padrão das telas de gerenciamento e do Painel.

Fundo `card`, borda `hairline`, raio de 14px. Cabeçalho com título em Poppins Semibold 16px na cor `primary` e subtítulo em `caption` ("2 ferramentas cadastradas"). Rodapé opcional para contador e paginação. Use `flush` quando o conteúdo for uma tabela que encosta nas bordas.

## ConfirmDialog

Modal de confirmação de exclusão, derivado do modal "Sessão expirada" e reaproveitado para departamento, link, ferramenta, membro, notícia, telefone e banner.

420px de largura, raio de 20px, ícone de lixeira centralizado em círculos concêntricos, título em pergunta na cor `danger` ("Excluir link?"), uma frase dizendo a consequência ("O link será removido permanentemente da aba Links e Ferramentas.") e botões empilhados: Excluir em cima, Cancelar embaixo.

## DataTable

Tabela de listagem das telas de gerenciamento (ferramentas, links, usuários, permissões).

Cabeçalho em `label` 12px sobre `canvas`, linhas de 14px com divisor `hairline`. A primeira coluna (nome) vai em negrito com `strong: true`. Ações da linha ficam na última coluna com `IconButton` editar e excluir. Filtros ficam acima da tabela, dentro do mesmo card.

## IconButton

Botão só com ícone, 28×28px, usado nas colunas de ação das tabelas (editar e excluir) e no X de fechar modais e toasts.

Sempre passe `label` (vira `aria-label` e tooltip). A lixeira usa `tone="danger"`, na cor `danger` (#EF4443), padronizada no Design QA. O fechar usa `tone="plain"`, sem borda, em `muted-foreground`.

## Modal

Modal de formulário (adicionar ou editar), 448px de largura, raio de 16px e padding de 24px.

Título em Poppins Bold 18px com X à direita; campos com gap de 16px; rodapé com Cancelar (secundário) e a ação principal (primário) alinhados à direita. O rótulo do botão principal repete o verbo do título: "Adicionar link" → "Adicionar". Centralizado na tela sobre overlay escuro (Design QA).

## Pagination

Paginação compacta no rodapé dos cards de tabela, sempre acompanhada do contador "Exibindo X de Y" à esquerda.

Página atual com fundo `muted-foreground` e texto branco; setas em `muted-foreground`, desabilitadas nas pontas.

## SidebarNav

Menu lateral escuro da versão V2 do Painel, com logo, busca de menus, grupos e perfil do usuário no rodapé.

Fundo `sidebar`, item ativo em `sidebar-active`, rótulos de grupo em `overline` caixa alta (Navegação, IA & Automação, Administração). O perfil saiu do topo da página e fica no rodapé do menu. A assistente se chama Atena (não mais Clara). A versão anterior, clara, usa `canvas` com item ativo em `menu-active`.

## StatusBadge

Selo de status em pílula com ponto, usado na coluna Status das tabelas de gerenciamento.

Ativo usa `success-bg` com texto `success-icon`; Inativo usa `muted` com `muted-foreground`. Texto curto, uma palavra.

## Tabs

Abas com sublinhado para separar áreas de uma mesma tela, como no Gerenciamento (Usuários, Grupos, Sistema, Ferramentas e Links) e nos Departamentos (Sobre, Visão Geral, Links e Ferramentas).

A aba ativa ganha sublinhado de 2px e texto em `primary`. Ícone opcional à esquerda. Rótulos curtos, sem verbo.

## Tag

Chip em pílula para valores selecionados, permissões e filtros aplicados.

`variant="action"` mostra as ações disponíveis de uma permissão (Visualizar, Criar, Editar, Excluir) com texto em `ink`. Com `onRemove`, ganha o X para remover. Fundo `muted`, borda `hairline`, Inter Semibold 12px.

## TextField

Campo de formulário com label acima, input de 44px, borda `hairline` e raio de 8px.

Label em Inter Semibold 14px; obrigatório marcado com asterisco em `danger`. Placeholder em formato de exemplo ("Ex: Sistema de Compras (TOTVS)"), nunca repetindo o label. Gap de 6px entre label e campo e de 16px entre campos.

Para seleção múltipla (ex.: Visibilidade), passe `Tag`s removíveis como children. Para filtros de tabela, use a classe `cc-select` em um `select` com altura de 36px.

## Toast

Mensagem temporária de feedback com quatro tipos: sucesso, informação, alerta e perigo.

350px de largura, raio de 8px, fundo tingido do tipo e barra inferior de 3px que mostra o tempo restante. Título curto no passado ou no estado ("Link adicionado", "Sessão expirando") e uma linha de detalhe. Sempre com X para fechar. Perigo e alerta usam `role="alert"`; os demais, `role="status"`.
