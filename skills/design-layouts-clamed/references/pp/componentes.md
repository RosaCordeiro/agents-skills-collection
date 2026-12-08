# Componentes — Preço Popular

Componentes em CSS puro: carregue `tokens.css` e `bundle.css` e use as classes descritas abaixo.

## Botao

# Botão

Botão de ação do site e do app PP, em três tipos (primário, secundário e negativo) e cinco estados (Padrão, Hover, Clique, Carregando e Bloqueado).

## Anatomia
- Altura 46px, padding `espaco-12` em todos os lados, raio `raio-8`, gap `espaco-8` entre ícone e texto.
- Texto Manrope Bold. O estilo `botao` diz 14px, mas os componentes do Figma estão com 16px; a folha de estilo segue o componente (16px).
- Ícone opcional à esquerda ou à direita, 24×24px (propriedades "Ícone esquerda" / "Ícone direita" no Figma).

## Tipos
- **Primário** (`.btn-primario`): fundo `verde-300-pp`, texto branco. Uma ação principal por tela (ex.: "Adicionar à sacola", "Finalizar compra").
- **Secundário** (`.btn-secundario`): fundo branco, borda e texto `verde-300-pp`. Ações alternativas ao lado do primário.
- **Negativo** (`.btn-negativo`): borda e texto `alerta-erro-200`. Ações destrutivas (cancelar, excluir).

## Estados
- Hover: fundo `verde-200` com borda e texto `verde-300-pp`.
- Clique e Carregando: fundo `verde-400`, texto branco; Carregando troca o conteúdo pelo spinner (tabler:loader-2) e mantém a largura.
- Bloqueado: fundo `neutra-200`, borda e texto `neutra-400`; use o atributo `disabled`.

## Uso
- Escreva "sacola", nunca "carrinho".
- O verde principal (`verde-300-pp`, #009b41) com texto branco fica em 3,6:1: atende texto grande (18px bold+), mas não os 4,5:1 de texto comum. Os botões do Figma usam texto de 14–16px nele; está mantido como no Figma e sinalizado para revisão.
- O consumidor fornece o rótulo e, se houver, o ícone em SVG com `stroke="currentColor"`.

## BotaoPrograma

# Botão de programa (PBM e Dermaclub)

Botão quadrado de 44×44px que identifica e aciona os programas PBM e Dermaclub na PDP e na sacola.

- Raio `raio-8`, padding 10px, borda 1px na cor do programa.
- PBM: `roxo-pbm` → hover `roxo-pbm-300` → clique `roxo-pbm-950`.
- Dermaclub: `rosa-dermaclub` → hover `rosa-dermaclub-hover` → clique `rosa-dermaclub-900`. Texto branco sobre `rosa-dermaclub` fica em 3,1:1: use o ícone/selo, ou texto `neutra-preto`.
- Bloqueado: `neutra-200` com borda `neutra-400`.
- O consumidor fornece o ícone/selo do programa (os previews usam só uma sigla).

## BotaoTerciario

# Botão terciário

Botão só de texto, sem fundo nem borda, para ações de menor peso como "Ver mais" e "Alterar".

- Padding `espaco-8`, raio `raio-8`, altura mínima 28px, texto Manrope Bold 16px em `verde-300-pp`.
- Clique: texto `verde-400`. Bloqueado: texto `neutra-400`.
- Use dentro de cards e listas, nunca como única ação de uma tela.

## Breadcrumb

# Breadcrumb

Trilha de navegação no topo das páginas de categoria e produto do site.

- Itens em Manrope Regular 12px `neutra-preto`, padding `espaco-4`, raio `raio-4`.
- Hover: fundo `verde-100`. No Figma o hover usa #d6ffe7 solto; aqui aplicamos o token mais próximo da marca.
- Separador "/" em `neutra-500`.

## Checkbox

# Checkbox

Seleção em formulários e filtros: múltiplo (caixa quadrada, várias escolhas) e único (círculo, uma escolha, como um radio).

- Caixa 16×16px, borda 1px `neutra-preto`, raio `raio-4` no múltiplo e circular no único; gap `espaco-4` até o rótulo (Manrope Regular 16px).
- Hover: fundo `neutra-200`. Marcado (múltiplo): fundo `neutra-preto` com ícone de check branco de 12px (traço Tabler) centralizado. Bloqueado: borda e texto `neutra-400`.
- O consumidor fornece o rótulo e liga o estado ao `input` real (a folha de estilo só desenha a caixa).

## IndicadorCarrossel

# Indicador do carrossel

Pontos que mostram a posição no carrossel de banners e vitrines (no Figma: Slider_componente).

- Pontos 8×8px, ativo em pílula 16×8px, gap `espaco-8`, raio `raio-pill`.
- Inativo só com borda 1px; ativo preenchido. No Figma a cor é "Vermelho PP" (de outra biblioteca); aqui usamos `vermelho-300-pp`.

## Link

# Link

Link de texto em `azul-link`, Manrope SemiBold 12px, com padding `espaco-8` e raio `raio-8` como área de toque.

- Clique: `azul-link-clique` (#0b92bd). Bloqueado: `neutra-400`.
- Atenção: `azul-link` tem 2,9:1 sobre branco, abaixo dos 4,5:1 recomendados para texto. Mantido como está no Figma; vale revisar.
- Em texto corrido use o estilo `links` (14px Regular).

## Navbar

# Navbar

Barra de navegação inferior do app PP com cinco destinos: Início, Categorias, Ofertas, Pedidos e Perfil.

- Altura 80px, fundo `navbar-fundo` (branco 75%) com desfoque de fundo 12px e sombra de 24px.
- Ícones 28×28px (home, dashboard, percent, package, user — Tabler) e rótulo Manrope Medium 10px; gap de 24px entre itens.
- Item ativo na cor principal (`verde-300-pp`); os demais em `neutra-500`.
- No Figma existem as variantes Geral, Início, Categorias, Ofertas, Pedidos e Perfil (uma para cada item ativo).
- As cores do componente no Figma vêm de variáveis de outra biblioteca ("Principal", "Fundo (navbar)", "Bordas e linhas"); aqui foram mapeadas para os tokens deste sistema.
