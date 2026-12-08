# CDV — Design System

Sistema visual das telas de **Atendimentos** e **Novo pedido** do CDV (Central Digital de Vendas), a central de televendas da CLAMED. Ele segue o relayout da tela inicial no Figma (biblioteca **Relayout - Tela inicial**, página 01.01 Componentes) e as telas do arquivo **Relayout - Novo pedido**.

## Princípios

- **Um verde de ação por contexto.** O botão primário (`primary`) fica só na ação principal: Finalizar pedido, Assumir chat, Cadastrar. Buscar, Consultar, Salvar e Copiar são secundários (`card` + borda `border-field`).
- **Lima só para criar pedido.** `lime` aparece apenas no botão “Novo pedido para esse cliente” e na barra de frete grátis.
- **Colunas sempre lado a lado.** Em telas menores, as laterais recolhem em barras de `nav-width`; nada desce para baixo.
- **Nada truncado que mude o sentido.** Nome de produto sempre completo, com dosagem.
- **Ícone sozinho tem tooltip.** Todo botão só de ícone leva `title` e `aria-label`.

## Conteúdo e tom

- Português do Brasil, frases curtas, sem ponto final em toasts e botões.
- Termos do CDV: **carrinho** (no sistema interno; “sacola” é só nos apps PP/DC), **Clara** (assistente virtual do WhatsApp), **CLAMED** sempre em caixa alta.
- Botões como ação: “Finalizar pedido”, “Assumir chat”, “Editar dados e endereço”, “Novo pedido para esse cliente”.
- Toasts com nome completo do produto: “Dorflex 300+35+50mg 36 comp. adicionado ao carrinho”, “O item … não tem estoque na loja escolhida”.
- Erros apontam o passo: “Informe o CPF/CNPJ do cliente (passo 3).”
- Valores com vírgula (R$ 12,90) e sinal de menos tipográfico (−20%, −R$ 5,00).
- Dados sensíveis mascarados: CPF `***.***.789-09`, telefone `(47) 9••••-4821`.
- Rótulos com só a primeira letra maiúscula; caixa alta só em siglas (PP, DC, CLAMED).

## Fundamentos visuais

- **Cor.** Página em `page`, cards em `card` com borda `border-card`, raio `radius-lg` e sombra `shadow-card`. Texto em `ink`; secundário em `ink-muted`/`ink-subtle`; labels em `ink-label`. Títulos de página e total em `title`.
- **Bandeiras.** PP: `pp-bg` + `pp-ink` (hover do filtro `icon-hover`). DC: `dc-bg` + `dc-ink` (hover `dc-hover`). Só em tags, filtros e no seletor de rede.
- **Semânticas.** Sucesso `success` (pills em `success-bg` + `success-ink`), Nota `note`, Alerta `alert` (banner `alert-bg` + `alert-ink`), Erro `error` (fundo `error-bg` + `error-ink`; validação em `error-text`).
- **Selos de produto.** Farmácia Popular `low-stock-bg`/`low-stock-ink`, Geladeira `seal-fridge-bg`/`seal-fridge-ink`, Controlado `error-bg`/`error-ink`, Portaria `seal-ordinance-bg`/`seal-ordinance-ink`.
- **Tipografia.** Manrope em todas as telas (Google Fonts, pesos 400–800). Escala: `page-title` 32, `card-title` 18, `section-title` 16, `body` 14, `caption` 12. Números em colunas com `tabular-nums`.
- **Espaço.** Múltiplos de 4: `space-4` entre colunas e cards, `space-6` de padding de card, `space-8` lateral de modal.
- **Raio.** `radius-sm` botões, `radius-md` campos e balões, `radius-lg` cards/modais/toasts, `radius-chip` chips, `radius-pill` tags.
- **Alturas.** Botões e campos `control-height`; chips `control-height-sm`; ícones `icon-button`; menu `nav-item`.

## Estados

| Elemento | Hover | Pressionado / ativo |
| --- | --- | --- |
| Botão primário | `primary-hover` | `primary-active`; desabilitado `border-field` |
| Botão secundário | fundo `surface-close`, borda `secondary-hover-border` | fundo `secondary-active`, borda e texto `primary` |
| Botão lima | `lime-hover` | — |
| Botão de ícone | `icon-hover` | `primary` com ícone branco |
| Fechar / recolher | `close-hover` | — |
| Lixeira | fundo `danger-hover`, ícone `error` | — |
| Chip / segmentado inativo | `icon-hover`, texto `title` (DC: `dc-hover` / `dc-ink`) | `title` com texto branco (PP/DC na cor da bandeira) |
| Item de menu | `surface-close` | `primary`, ícone preenchido branco, texto Bold |
| Linha de lista | `surface-close` | `surface-soft` (seleção de produtos: + barra interna 3px `primary`) |

Foco por teclado: contorno 2px `primary`, afastamento 2px. Transições de cor: 120ms.

**Toasts** (canto inferior direito no CDV, 24px das bordas, até 420px): Sucesso 3s, Nota 4s, Alerta 6s, Erro 8s; até 3 empilhados com 8px, o mais recente no topo; mensagem igual reinicia o tempo; entra subindo 16px com fade (220ms), sai com fade (180ms).

## Iconografia

Ícones de traço 1,5–1,8px, 16–20px, cantos arredondados, cor `primary` (ações) ou `ink-muted` (neutros). Item de menu ativo usa a versão **preenchida** em branco. Ícones do menu: Início (casa), Atendimentos (balão com duas linhas), Novo pedido (carrinho com +), Pedidos (caixa), Cliente (pessoa), Manuais (documento). Barras recolhidas usam só a seta de expandir (›) e o nome na vertical. O logo CDV vem da biblioteca no Figma; aqui não há arquivo do logo.

## Telas

- **Atendimentos** (com chat): lista de conversas recolhível (filas Minhas · Clara · Pendentes, filtro Todas/PP/DC), conversa com caixa de mensagem fixa, Insights recolhido por padrão (custo da conversa e pedidos).
- **Novo pedido — com chat**: chat fixo na altura da tela à esquerda (até 600px); passos 1 Entrega → 2 Carrinho → 3 Cliente → 4 Pagamento no centro; Sugestões acima do Resumo do pedido na coluna `side-column`.
- **Novo pedido — sem chat**: mesma estrutura sem o chat, sem o item Atendimentos e sem ações de WhatsApp; seletor PP | DC sempre visível.
- **Seleção de produtos** (modal 1320px): Tipo · Código · Descrição + selos · Un. · Preço un. · Desc. · Preço final · Saldo · Sit. · substitutos · detalhes · adicionar. Substitutos agrupados em Genérico → Similar → Referência.

## Responsividade

| Largura | Muda |
| --- | --- |
| < 1440px | Insights vira barra de 56px |
| < 1280px | Chat ou “Vincular conversa” vira barra de 72px |
| < 1200px | Sugestões recolhem |
| < 1100px | Lista de conversas vira barra de avatares; Resumo esconde os itens |
| Card do carrinho < 600px | Cada item em 2 linhas |

## Regras de negócio que afetam a interface

- O cadastro do cliente nunca é puxado pelo número da conversa; o CPF/CNPJ é obrigatório.
- A rede vem do canal da conversa; no pedido avulso, o operador escolhe PP | DC.
- O CEP é exigido só para finalizar; ao informar, itens sem saldo ganham “Sem saldo na loja escolhida” e bloqueiam o Finalizar.
- A Clara repassa só a localização, sem CEP (atalho “Pedir CEP no chat”).
- Pontos a confirmar: tipos O e situações P/I, selo “Portaria”, regra de loja/entregador por CEP, saldo no CDV, contraste de `success` e `alert` em texto pequeno.
