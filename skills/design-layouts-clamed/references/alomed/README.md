# ALOMED

Style guide do ALOMED, sistema interno da CLAMED para pedidos, entregas e operação dos hubs (novo pedido, consulta de pedidos, frete, roteiro, PBM, PLP dos Correios, romaneio e etiquetas). Fonte: arquivo Figma **ALOMED - Design System** (páginas 1.0 Style guide, 2.0 Componentização e 3.0 Iconização).

## Conteúdo e tom

O ALOMED é uma ferramenta de trabalho para atendentes e operadores: a interface fala pouco e de forma direta.

- **Avisos dizem o fato e a quantidade**: “Há 1 pedido em atraso”, “Há 1 pedido com ocorrência”.
- **Rótulos, cabeçalhos de tabela, chips e menu em caixa alta**: NOVO PEDIDO, ASSUNTO(S) DA BUSCA, LIMPAR FILTROS. Títulos de página e textos corridos em caixa normal.
- **Botões com um verbo**: Fechar, Cancelar, Buscar, Confirmar, Resolvido.
- **Alertas com título curto e exclamação** (“Info!”, “Sucesso!”) e uma frase de explicação.

## Fundamentos visuais

**Cor.** O verde é a marca: `verde-100-1` (#134C32) no menu lateral e nos estados de clique, `verde-200-1` (#10B981) nas ações positivas, e o degradê radial `degrade-1`→`degrade-4` só no header. `azul-escuro-1` (#334155) é o texto de status e tags. As secundárias têm papel fixo: `vermelho-2` para erro e cancelamento, `laranja-2` para atenção e atraso, `roxo-2` para fechar modais, `azul-claro-2` para carregamento. Cada cor de botão tem uma escala de três tons (default, clique, borda) mais um tom translúcido para o estado timer. Neutros: `branco`, `cinza-100` a `cinza-400`, e os tons de tabela (`texto-tabela`, `fundo-cabecalho-tabela`).

**Tipografia.** Inter em todo o produto, substituindo a Segoe UI (a proposta do arquivo explica a troca: unificar a fonte dos produtos digitais internos e modernizar a interface). Entrelinha = tamanho da fonte + 4px. Escala: 32px só no título do alerta; 16px para títulos de página, texto corrido e botões de modal; 14px para botões e checkboxes nas páginas; 12px para subtítulos e tabelas; 10px no input e 8px nos chips. O menu lateral e o nome no header ainda usam Segoe UI (`menu-legado`) e devem migrar.

**Forma.** Raio `raio-8` em quase tudo (botões, inputs, cards, toasts); `raio-4` nos status; pílulas (`raio-chip`, `raio-pill`) em chips e tags; `raio-16` só no alerta. Profundidade é pouca: a única sombra definida é `sombra-botao`, nos estados hover, press e loading. Páginas são cards brancos sobre `cinza-100`, com padding e gap de 16px.

## Iconografia

Ícones próprios em 16, 24 e 32px, cor `cinza-400`, majoritariamente preenchidos (alguns em traço de 2–2.5px, como informação e envio). Sobre o verde do menu e do header eles ficam brancos; o item ativo do menu fica `verde-200-1`. O grupo **Ícones** traz 26 dos 50 em 32px, com o SVG de cada um em `icones.json`.

## Componentes

Botão (quatro escalas, seis estados), Input, Checkbox, Filtro sanfona com Limpar filtros, Status (atraso, ocorrência, transferência, infos), Toast e Alerta (template SweetAlert), Header, Menu lateral e a Tabela-mãe, o modelo das páginas de consulta. As previews são HTML estático com as classes de `components/bundle.css`.

## Divergências encontradas no Figma

- `roxo-botao-default`: o card do style guide diz #A855F7, mas a variável e o componente usam #6366F1 (adotado aqui).
- `cinza-100`: o card do style guide diz #DBDBDB, a variável diz #F4F4F4 (adotado aqui).
- As seções “Escala Vermelha” do style guide também contêm as escalas azul e laranja, e a “Escala Roxa” aparece duplicada.
- O header usa quatro paradas no degradê; o card do style guide mostra três.
- 13px (nome e matrícula no header) é o único tamanho ímpar da escala.
- Contraste: texto branco sobre `verde-200-1`, `vermelho-2`, `roxo-2` e `laranja-2` fica abaixo de 4.5:1.

## O que ainda não está aqui

Modais completos (PLP, Cobre preço, finalização do Novo Pedido, PBM, Programa de Desconto Progressivo, liberar entrega Rappi, cliente sem e-mail), opções de receita, frete e pagamento (Débito, Crédito, PIX, Link), módulos de frete grátis, card de notificação e Menu home, além de 24 ícones.
