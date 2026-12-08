# Componentes — ALOMED

Componentes em CSS: carregue `tokens.css` e `bundle.css` e use as classes descritas abaixo.

## Alerta

# Alerta

Modal de alerta do SweetAlert: card branco com raio `raio-16`, padding 16px e itens centralizados com gap 20px. Ícone de 119px, título `titulo-alerta` (Inter Bold 32px, uso exclusivo deste modal), mensagem `texto-regular` e o botão roxo **Fechar**.

- **Info**: ícone de exclamação em `laranja-2`.
- **Sucesso**: ícone de check em `verde-200-1`.

No Figma o card tem 565px de largura; a preview usa 420px para caber lado a lado.

## Botao

# Botão

Botão de ação com 125 × 49 px, raio `raio-8`, borda de 2px e texto Inter Bold 16px (`botao-modal`); a variante Buscar usa 14px (`botao-pagina`) e não tem borda.

## Escalas e quando usar

- **Roxo** (`roxo-botao-*`): fechar modais e alertas (Fechar).
- **Vermelho** (`verm-botao-*`): cancelar ou ação destrutiva (Cancelar).
- **Verde** (`verde-200-1` / `verde-100-1` / `verde-borda`): confirmar e concluir (Resolvido, Buscar).
- **Azul** (`azul-botao-*`) e **Laranja** (`laranja-botao-*`): escalas definidas no style guide, ainda sem componente desenhado.

## Estados

`default` → `hover` (ganha `sombra-botao`) → `press` (cor de clique + sombra) → `loading`/`carregamento` (spinner branco 24px no lugar do texto) → `timer`/`cooldown` (fundo translúcido, texto `5s` em #282828, para impedir clique duplo) → `desativado` (`cinza-100`, borda e texto `cinza-200`).

## Atenção

Texto branco sobre `verde-200-1`, `vermelho-2` e `roxo-2` fica abaixo de 4.5:1. É o que está no Figma; vale revisar contraste numa próxima versão.

## Checkbox

# Checkbox

Caixa de 13px com borda `cinza-300` e raio 2.3px; marcada, fica `verde-100-1` com check branco. Label em Inter SemiBold 14px (`cinza-400`), gap de 5px.

A **opção com borda** (filtros de plataforma, entregador e modalidade) é um item com padding 4px, borda #D9D9D9 e raio `raio-4`, ainda em Segoe UI 12px e com o azul #1967D2 do Material quando marcada. Ela vem do layout antigo: ao refazer filtros, prefira o checkbox Inter acima. O link **Selecionar todas** (Segoe UI 12px, `cinza-300`) acompanha os filtros.

## FiltroSanfona

# Filtro sanfona

Linha de chips com os filtros aplicados, abaixo do campo de busca. Cada chip tem 19px de altura, raio `raio-chip` e texto `chip` (8px, caixa alta, `chip-texto`) seguido de um X de 11px.

- **Ativo** (o que agrupa os demais): fundo `chip-ativo`, X em `verde-100-1`.
- **Filtro**: fundo `cinza-100`, X em `vermelho-2`.

**Limpar filtros** fica alinhado à direita da mesma linha: fundo `amarelo-fundo`, ícone de lixeira e texto em `laranja-2`. Tem também estados press e desativado no Figma.

## Header

# Header

Barra superior de 86px com o degradê radial da marca (`degrade-1` → `degrade-4`), padding horizontal `espaco-42`, logo branco de 177px à esquerda e, à direita, numa faixa de 605px: atalhos (som, pedidos, relâmpago em #FFC700, notificações, configurações, trocar filial), usuário com nome e matrícula e o botão sair.

O nome e a matrícula ainda estão em Segoe UI Bold 12px no componente; o style guide define 13px Inter para esse texto (`header-nome`).

## Input

# Input

Campo de texto com padding 10 × 16, borda 1px `input-borda` e raio `raio-8`; texto 10px em caixa alta (`input`).

- **default**: placeholder em `input-borda`, peso 400.
- **preenchido**: valor em `input-texto`, peso 500.
- **erro**: borda `vermelho-2`.

Na tabela-mãe o input de busca ocupa a largura toda e tem 39px de altura, alinhado ao checkbox e ao botão Buscar.

## MenuLateral

# Menu lateral

Navegação principal em `verde-100-1`, com 651px de altura. **Fechado** (63px) mostra só os ícones; **aberto** (187px) mostra ícone e rótulo em Segoe UI Bold 12px, caixa alta, espaçamento 0.66px (`menu-legado`). O item da página atual fica em `verde-200-1`; os demais em branco.

Itens, na ordem: Início, Novo pedido, Pedido, Cliente, Roteiro, Frete, Relatório, Notificações, Manuais, Config. Na preview os ícones são os da biblioteca de ícones do arquivo, em 29px.

## Status

# Status

Avisos clicáveis que levam à lista filtrada. Altura 32px, padding horizontal 16px, raio `raio-4`, texto `botao-pagina` em `azul-escuro-1`, um ponto de 10px à esquerda e uma seta em pílula `azul-escuro-1` à direita.

- **Pedido em atraso**: fundo `laranja-botao-borda`, ponto `laranja-2`; no hover ganha borda `atraso-hover-borda`.
- **Pedido com ocorrência**: fundo `ocorrencia-fundo`, ponto `vermelho-2`.
- **Transferência necessária** (tag): fundo `azul-botao-borda`, borda 1px `azul-escuro-1`, raio `raio-8`, ícone de informação 24px; tem hover e press.
- **Infos** (pílula): fundo `azul-botao-borda`, raio `raio-pill`, Inter SemiBold 16px; tem hover e pressing.

## TabelaMae

# Tabela-mãe

Modelo de página de consulta (relatórios, pedidos). Dois cards brancos com raio `raio-8` sobre fundo `cinza-100`, gap 16px.

1. **Busca**: título H1 (`titulo-pagina`, `texto-tabela`), divisor, subtítulo ASSUNTO(S) DA BUSCA (`subtitulo`), input de largura total, filtro sanfona com Limpar filtros à direita, checkbox opcional e botão Buscar verde de 39px.
2. **Resultado**: título H2 com o ícone de exportar Excel à direita e a tabela.

**Tabela**: cabeçalho em `fundo-cabecalho-tabela` com texto `subtitulo`; linhas de 12 × 8px de padding com texto `texto-tabela` (Inter Medium 12px), alternando `branco` e `cinza-100`; no hover a linha ganha borda 1px `verde-100-1`. Primeira coluna opcional com checkbox.

Cada bloco é opcional no componente (título H1/H2, subtítulo, busca, sanfona, checkbox, botão, Excel). Na preview o ícone do Excel aparece como texto.

## Toast

# Toast

Feedback rápido de uma ação. Card branco, raio `raio-8`, padding `espaco-20`, gap 16px, ícone de 32px e texto Inter Medium 16px em preto.

- **Loading**: arco em `azul-claro-2`.
- **Confirmação**: círculo com check em `verde-200-1`.
- **Erro**: círculo com X em `vermelho-2`.

Os toasts e os alertas vêm do template do **SweetAlert**. No Figma o card tem uma sombra (drop shadow) cujo valor não foi exportado; aqui a preview usa uma borda `cinza-100` só para destacar o card do fundo.
