# Componentes — PULSE

Componentes em CSS: carregue `tokens.css` e `bundle.css` e use as classes descritas abaixo.

## AvisoSistema

# AvisoSistema

Faixa de aviso em largura total (Notificações e Pedido Agendado no Figma, 1264px): fundo branco, padding `space-12`/`space-16`, ícone de 16px em `laranja-300`, título Inter Semi Bold 16 e texto Inter 14. No Figma o texto usa #545454; aqui foi para `cinza-500`. Para novidades do sistema e alertas de pedido; não usar para erro (use BarraNotificacao).

## BarraNotificacao

# BarraNotificacao

Mensagem de retorno de 328px: fundo branco, `radius-8`, `shadow-card`, padding e gap `space-16`, ícone de 24px + texto Inter 16.

Tipos e cor do ícone: sucesso `icone-sucesso`, erro `icone-erro`, aviso `icone-aviso`, info `icone-info`. O tipo erro pode trazer ações abaixo (secundário à esquerda, primário à direita). O tipo vem do ícone; a mensagem diz o que aconteceu em uma frase.

## Botao

# Botao

Botão principal do PULSE: 34px de altura, `radius-7`, padding `space-10`/`space-45`, rótulo Inter Bold 14 (`botao-14`).

- **Primário** (`verde-escuro-200`, texto branco): a ação principal da tela. Hover e pressed ganham `shadow-hover`; ativo (selecionado) vira `verde-escuro-500`; pressed troca o rótulo pelo ícone de carregando.
- **Primário com ícone**: ícone de 16px à esquerda do rótulo, gap `space-10`.
- **Primário vermelho** (`vermelho-300`): ações destrutivas (cancelar pedido, excluir).
- **Secundário** (borda e texto `verde-claro-100`, fundo branco): ação alternativa ao lado do primário — em modais e barras de erro vem à esquerda.
- **Desabilitado**: fundo `cinza-300`, texto `cinza-400`, para todas as variantes.

Contraste: branco sobre `verde-escuro-200` dá 3,6:1, `verde-claro-100` sobre branco 2,3:1 e branco sobre `vermelho-300` 3,8:1 — todos abaixo de 4,5:1 para texto de 14px. Mantidos como no Figma; para telas novas, avaliar `verde-escuro-300` (4,8:1) no primário e `verde-claro-300` (5,4:1) no texto do secundário.

## BotaoCompacto

# BotaoCompacto

Botão pequeno para ações dentro de tabelas e formulários densos (Salvar, Imprimir, Baixar): 26px de altura (28px com ícone), `radius-4`, Inter Bold 12 (`botao-12`).

Habilitado em `verde-escuro-200` com texto branco; desabilitado em `cinza-300` com texto `cinza-400`. Com ícone, ícone de 16px e gap de 2px. No Figma: Botão_salvar, Botão_icon, Botão_baixar.

## BotaoEntrar

# BotaoEntrar

Botão da tela de login: 153×38px, formato pílula (`radius-pill`; no Figma, raio de 39px), fundo `verde-escuro-400` e texto branco Inter Regular 14. Usar só no login, abaixo dos campos de matrícula e senha (ver CampoLogin).

## CampoLogin

# CampoLogin

Campo da tela de login (Imput-matricula e Imput-senha no Figma): 236×47px, fundo `cinza-200`, `radius-8`, texto Inter Regular 14 em `verde-escuro-400`. Em foco, borda de 1px `verde-escuro-200`. O campo de senha tem variantes com ícone de mostrar/ocultar. Usar junto do BotaoEntrar.

## CampoTexto

# CampoTexto

Campo de texto com label acima: label Inter Medium 14 `cinza-500`, gap `space-8`, caixa de 40px com borda `cinza-300`, `radius-8`, padding 11/`space-12`. Placeholder em `cinza-400` (2,0:1 sobre branco — nunca usar placeholder no lugar do label).

## Checkbox

# Checkbox

Caixa de 24px, `radius-4`, borda de 2px `cinza-400` quando desmarcada; marcada, fundo `verde-escuro-500` com check branco. Usada nos filtros de modalidade (Motoboy, Transportadora, Retirada na loja, Armário inteligente, Bike) e em “selecionar todas”. Sempre acompanhada de rótulo clicável.

## MenuItem

# MenuItem

Item do menu superior (Menu_novo pedido, Menu_pedidos, Menu_roteiros, Menu_frete, Menu_relatório, Menu_etiqueta): ícone + rótulo Inter Medium 14, padding `space-10`. Padrão em `verde-escuro-400`; ativo/hover em `verde-escuro-200`. Os ícones reais de cada item estão no Figma; aqui o ícone é ilustrativo.

## Modal

# Modal

Diálogo de confirmação de 328px: fundo branco, `radius-8`, `shadow-card`, padding `space-16`. Título Inter 18 Semi Bold com botão fechar de 16px; descrição Inter 16 em `cinza-500`, gap `space-4`. Ações no rodapé: secundário à esquerda, primário à direita.

## Radio

# Radio

Círculo de 24px com borda de 2px `cinza-400`; selecionado, borda `verde-escuro-500` e miolo de 12px na mesma cor. Para escolher uma opção entre poucas visíveis; acima de 5 opções, prefira Selecao.

## Selecao

# Selecao

Select com label: caixa de 44px, `radius-8`, padding `space-10`/`space-12`, ícone opcional de 18px à esquerda e seta à direita, texto `cinza-400` até haver escolha.

Estados: padrão (borda `cinza-300`), hover (`cinza-400`), aberto (`verde-claro-100`), erro (`alerta-erro` + mensagem em `erro-texto` abaixo), desabilitado. A lista abre logo abaixo com Opções de 44px (Inter Regular 14, `cinza-500`); hover em `verde-claro-50`.

A mensagem de erro no Figma está em Light 11px; aqui foi para 12px, seguindo a regra de tamanhos pares.

## Toggle

# Toggle

Interruptor de 40×24px (ON/OFF no Figma). Desligado: trilho com borda `cinza-400` e bolinha `cinza-400`; ligado: trilho `verde-escuro-500` e bolinha branca. Para configurações que valem na hora, como ativar/desativar notificações.
