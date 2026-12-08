# Central CLAMED

Style guide da Central CLAMED, a intranet corporativa da CLAMED. Reúne o que é comum entre as telas do arquivo Figma "Telas - Central CLAMED" (Painel V2, Departamentos, Gerenciamento, modais, toasts e menu) e as decisões tomadas nos últimos ajustes de UX. Serve de base para prototipar telas novas da Central direto nos artefatos do Claude.

## Princípios

**Limpo antes de completo.** O Painel caminha para menos poluição: banners e notícias juntos num feed, atalhos de IA num card lateral. Cada tela tem um título, um subtítulo e cards; o resto entra só se for usado.

**Verde é marca, não decoração.** `primary` aparece em títulos de card, item ativo e links fortes. O fundo da página é `canvas`, quase branco, para os cards em `card` respirarem.

**Ação segura.** Excluir sempre passa pelo modal de confirmação com pergunta e consequência. Lixeiras em `danger`, sempre a mesma cor.

**Um padrão por problema.** Modal de exclusão, toast, card com tabela e abas já existem; reaproveite antes de criar outro.

## Tom de voz

- CLAMED sempre em caixa alta. A assistente de IA se chama **Atena** (o nome Clara foi descontinuado; troque onde aparecer).
- Títulos de página são substantivos ou verbo + objeto: "Gerenciar usuários, grupos e permissões". Subtítulo em uma frase explicando o que dá para fazer ali.
- Botões no infinitivo, só a primeira letra maiúscula: "Adicionar", "Salvar alterações", "Ver mais publicações".
- Confirmação de exclusão como pergunta curta ("Excluir link?") seguida da consequência ("O link será removido permanentemente da aba Links e Ferramentas.").
- Placeholders como exemplo ("Ex: Sistema de Compras (TOTVS)"), nunca repetindo o label.
- Siglas de área em maiúsculas (RH, TI) e nomes de departamento com iniciais maiúsculas ("RH - Gestão de Pessoas").

## Cores

O verde institucional `primary` (#21553B) é a cor de identidade. O verde de ação `action` (#5E9261) é o botão primário das telas atuais. O menu lateral V2 usa `sidebar` (#133022) com item ativo em `sidebar-active` (#2E7D52). O verde-limão `accent-lime` vem do símbolo da marca e fica só em detalhes gráficos.

Superfícies: `canvas` no fundo da página, `card` em cards, modais e inputs, `muted` em chips, avatares e placeholders. Bordas sempre `hairline`. Texto em `ink` (principal) e `muted-foreground` (secundário).

Feedback segue a coleção Feedback do Figma: `success-*`, `info-*`, `warning-*`, `danger-bg` e `danger-bar` para os toasts; `danger` (#EF4443) para lixeiras e títulos de exclusão.

### Contraste: pontos de atenção

| Par | Contraste | Recomendação |
| --- | --- | --- |
| Branco sobre `action` (botão primário) | 3,65:1 | Não passa AA em 14px. Em telas novas, use `action-strong` (5,6:1). |
| Branco sobre `danger` (botão Excluir) | 3,76:1 | Use `feedback-danger` (4,5:1) no fundo do botão; mantenha `danger` nos ícones e títulos. |
| `muted-foreground` sobre `muted` | 4,2:1 | Só para texto de 14px semibold ou maior (ex.: chips). |
| `hairline` sobre `card` | 1,3:1 | Borda decorativa; um campo precisa também do label para ser identificado. |

## Tipografia

Duas famílias: **Poppins** para títulos e **Inter** para todo o resto (o Design QA pediu a troca para Inter nos textos de interface). Ambas vêm do Google Fonts.

| Estilo | Uso |
| --- | --- |
| `h1` Poppins Bold 30px | Título da página |
| `h2` Poppins Bold 18px | Título de modal e bloco |
| `card-title` Poppins Semibold 16px | Título de card, em `primary` |
| `body` Inter 14px | Subtítulo da página, corpo, inputs |
| `body-strong` Inter Semibold 14px | Labels, botões, nome em tabela |
| `label` Inter Semibold 12px | Chips, status, cabeçalho de tabela |
| `caption` Inter 12px | Contadores, horários, legendas |
| `overline` Inter Bold 10px, caixa alta | Grupos do menu lateral |

## Layout e espaçamento

A tela é menu lateral fixo à esquerda + área de conteúdo sobre `canvas` + rodapé institucional. O conteúdo abre com título (`h1`) e subtítulo (`body`, `muted-foreground`), depois abas quando houver, depois cards empilhados.

Espaçamento em cinco passos: `space-xs` 8, `space-sm` 12, `space-md` 16, `space-lg` 24, `space-xl` 32. O Design QA fixou **24px** como espaço padrão entre blocos e **16px** entre título e conteúdo. Margens laterais iguais em todas as telas.

Raios: formas pequenas (botões, inputs, toasts, itens de menu) em `radius-lg` 8px; formas grandes (modais, menu lateral) em `radius-3xl` 16px; cards em `radius-2xl` 14px; chips e status em `radius-pill`.

Controles: botões com 36px de altura (`control-height`), inputs de formulário com 44px (`input-height`).

## Componentes

Botão, botão de ícone, campo de texto, tag, status, abas, toast, modal de formulário, modal de confirmação, card, tabela, paginação e menu lateral. Cada um tem guia e preview na aba de componentes. Os mais usados juntos:

- **Tela de gerenciamento** = `Tabs` + `Card` com filtros + `DataTable` + `Pagination`, ações por linha com `IconButton` editar e excluir.
- **Adicionar/editar** = `Modal` com `TextField`s.
- **Excluir** = `ConfirmDialog`, seguido de `Toast` de sucesso.

## Iconografia

Ícones de linha, traço fino (cerca de 1,3 a 1,8px), cantos arredondados, 16px em botões e menu e 14px em botões de ícone. No Figma vêm de conjuntos do Iconify (Ionicons, Material Symbols, Formkit). Ícone sempre acompanha texto, exceto editar, excluir e fechar, que levam `aria-label`. As ferramentas não têm ícone próprio.

## Padrões definidos nos últimos ajustes

- Menu lateral escuro, com busca voltada aos menus no topo e perfil do usuário no rodapé (saiu do topo da página).
- Favoritos de ferramentas ficam no menu lateral, num item "Favoritos": ao clicar no ›, o conteúdo da própria sidebar é substituído (navegação em camadas, com ‹ para voltar), com pastas e edição por favorito.
- Painel em formato de feed, com banners e notícias juntos.
- Conversa com a Atena: fontes da resposta em lista, caixa de texto que cresce ao digitar, menu ⋮ e sem título da conversa.
- Permissão de links e ferramentas de departamento é individual, com a nomenclatura "[Departamento] - [Seção] - [Item]".

## Inconsistências a consolidar

O arquivo tem pares de valores quase iguais que vale unificar: `secondary` (#5D9260) e `action` (#5E9261); `text-body-alt` (#6A7A68) e `muted-foreground` (#5F786C); `neutral-border` (#E4E9E2) e `hairline` (#D6E1DC); e três vermelhos (`danger` #EF4443, `feedback-danger` #E03131, `danger-bar` #C0392B). Os títulos de exclusão usam Inter Bold 22px, fora da escala; o restante dos títulos é Poppins.

## Não sincronizado

Logo e ícones (o conector não permitiu baixar os arquivos; use a versão do Figma até eles serem adicionados aqui), arquivos de fonte (Poppins e Inter vêm do Google Fonts) e a coleção de variáveis gerada pela captura de um artefato, que duplica as cores com nomes genéricos e foi deixada de fora. As notas de uso parafraseiam o arquivo e o Design QA.
