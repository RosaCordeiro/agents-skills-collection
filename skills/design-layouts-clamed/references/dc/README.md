# Drogaria Catarinense

Style Guide do site e do app da Drogaria Catarinense. Fonte: arquivo Figma "Biblioteca - Style Guide" ([link](https://www.figma.com/design/jkVpmesB5obYdtwRwfosp9/Biblioteca---Style-Guide)), modo de variável "Drogaria Catarinense". O mesmo arquivo atende PP e DC por modos; este sistema traz só a bandeira DC.

## Conteúdo e tom

- Sempre "sacola", nunca "carrinho".
- CLAMED escrito em caixa alta.
- Textos curtos e diretos, em português do Brasil. Exemplos do Figma: "Frete e prazo de entrega", "Receba em até 4 dias úteis", "Leve 2 unidades e pague", "Combo do dia — Termina em: 04h 56min 11s".
- Preço sempre com "R$" e vírgula decimal: "R$ 22,90".

## Fundamentos visuais

**Cores.** A cor principal é `azul-300-dc`; a escala `azul-100` a `azul-500` cobre fundos suaves (100), hover (200), marca (300), clique/loading (400) e texto escuro (500). A cor secundária da marca é a escala `laranja`. Neutras de `neutra-branco` a `neutra-preto` para fundos, bordas e texto. Cores de apoio: `azul-link`, `amarelo-avaliacao`, alertas (sucesso, atenção, erro em 100 = fundo e 200 = destaque) e as cores dos programas PBM (roxo) e Dermaclub (rosa).

**Contraste.** O laranja da marca (`laranja-300-dc`) é cor gráfica: não passa como texto sobre branco. Para texto de oferta use `laranja-400` em 18px bold+ ou `laranja-500`. `azul-link` (2,9:1) e os destaques de alerta 200 de sucesso e atenção também não passam como texto sobre branco.

**Tipografia.** Uma família só, Manrope (Google Fonts), em Regular 400, Medium 500, SemiBold 600, Bold 700 e ExtraBold 800. Títulos e preços em ExtraBold; texto corrido em Regular; botões em Bold. Desktop e mobile têm escalas próprias para preço (28/24px) e título (24/20px).

**Espaçamento.** Não há variáveis de espaçamento no Figma; os valores foram medidos nos exemplos da página Espaçamentos: margem lateral de 16px no mobile, 16px entre blocos no mobile e 24px no desktop, padding de botão 12px e de card 16px.

**Forma.** Raio 8px em botões, 12px em cards, 16px em blocos de imagem e chips, pílula nos indicadores do carrossel. Sem gradientes; sombra só na navbar do app.

## Iconografia

Família principal **Tabler** (via plugin Iconify), com três tamanhos e espessuras de traço: 16×16px com traço 1,5px, 24×24px com 2px (padrão, inclusive dentro de botões) e 32×32px com 2,5px. Cada ícone tem duas versões: `-01` traço (contorno) e `-02` preenchido, usadas em pares para estado padrão e ativo/hover (ex.: sacola-01 → sacola-02 no hover do botão).

São cerca de 280 ícones de 24px no Figma, nas famílias: sacola, lixeira, calendário, curtida (coração), estrela, categoria, perfil, tag, caixa, ajuda, ticket, oferta/desconto, segurança, identificação, prancheta, localização, email, telefone, headset, prontuário, remédio, comprimidos, pílula, entrada e saída, enviar, configuração, play, pause, home, lupa, zoom in/out, edição, peso, mais/adição, proibido, chat, papel/documento, compartilhamento, bike/moto, visualização, notificação, 3 pontos, filtro, câmera, upload/download, alerta, microfone, gráficos (rosca, coluna, pizza, traço), certo, dinheiro, certificação, checkbox, fax, encomenda, tijela-manipulação, cancelar, reciclagem, apagar, audição, temperatura, teste, refrigeração, bug, vírus, rápido/express, loja, relógio, entrega/transportadora, tabela, copiar, biometria, flechas (8 direções e vitrine), redes sociais (instagram, facebook, google, apple, linkedin) e ia. Os arquivos SVG ainda não foram trazidos para cá; use o Figma ou o pacote Tabler Icons pelo nome equivalente.

## Logo

O logo DC está no Figma só como imagem (PNG) na capa e ainda não foi copiado para este sistema. Até lá, não redesenhe nem aproxime a marca: use o arquivo oficial.

## Componentes

Botão (primário, secundário, negativo), Botão terciário, Link, Checkbox (múltiplo e único), Breadcrumb, Indicador do carrossel, Botão de programa (PBM e Dermaclub) e Navbar do app. Os componentes são CSS puro: carregue `tokens.css` e `components/bundle.css` e use as classes descritas em cada componente.

## Pendências em relação ao Figma

- Logos e SVGs dos ícones (ver acima).
- Header PP/DC, Card produto, Fav, Destaque, Botão_Comprar e demais botões específicos da página "Componentes desktop".
- Páginas de alertas (PIN code e receita, site e app) e Hover informativo.
- Alguns componentes usam variáveis de outra biblioteca ("Vermelho PP", "Principal", "Fundo (navbar)", "Bordas e linhas") e alguns valores soltos (#d6ffe7, #0b92bd, #fe84af); foram mapeados para os tokens mais próximos e sinalizados nos componentes.
