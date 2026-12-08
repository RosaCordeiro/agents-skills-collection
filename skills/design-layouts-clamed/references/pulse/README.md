# PULSE — Design System

PULSE (Plataforma Unificada de Logística e Serviços Estratégicos) é o sistema interno da CLAMED para a operação de logística do e-commerce: separação de pedidos, roteiros de entrega, frete, etiquetas, prestadores e relatórios. É uma ferramenta de trabalho de uso diário, em telas densas, então o visual é sóbrio: verde da marca, muito branco e cinza, cor forte só onde há ação ou sinal.

Fonte: arquivo Figma **PULSE** (páginas *Style Guide* e *Componentes*). As cores vêm das variáveis do Figma; nomes de token seguem a escala de lá.

## Conteúdo e tom

- Português do Brasil, frases curtas e operacionais. O sistema fala do pedido, não do usuário: “O pedido 604897709 está próximo do horário de envio ao cliente.”
- Botões com verbo no infinitivo e no máximo três palavras: “Salvar”, “Imprimir”, “Adicionar prestador”, “Limpar filtros”, “Exportar taxas”.
- Títulos de aviso com substantivo: “Novidades”, “Pedido Agendado”.
- Mensagens de erro dizem o que faltou: “Você não selecionou a opção”.
- Modalidades de entrega têm nome fixo: Motoboy, Transportadora, Retirada na loja, Armário inteligente, Bike.
- CLAMED sempre em caixa alta.

## Fundamentos visuais

**Cores.** O verde escuro é a identidade: `verde-escuro-400` no logo, ícone, navegação e login; `verde-escuro-200` nas ações (botão primário, foco, item ativo); `verde-escuro-500` para o estado ativo e fundos de destaque. A família `verde-claro` é secundária — `verde-claro-100` na borda/texto do botão secundário e no select aberto, `verde-claro-50` no hover das opções. Neutros: `branco` em cards, campos e modais, `cinza-100` como fundo de página, `cinza-300` em bordas, `cinza-500` em labels e texto secundário, `texto` (#212121) no texto corrido. Vermelho só para destrutivo (`vermelho-300`) e erro (`alerta-erro`, `erro-texto`); laranja (`laranja-300`) para avisos do sistema. Tokens `legado-*` são estilos antigos que ainda existem no arquivo — não usar em telas novas.

**Contraste — atenção.** Três pares do Figma ficam abaixo de 4,5:1 para texto de 14px: branco sobre `verde-escuro-200` (3,6:1, botão primário), `verde-claro-100` sobre branco (2,3:1, botão secundário) e branco sobre `vermelho-300` (3,8:1). Foram mantidos como no arquivo. Em telas novas, prefira `verde-escuro-300` (4,8:1) para fundos com texto branco e `verde-claro-300` (5,4:1) para texto verde sobre branco. `cinza-400` (2,0:1) só para placeholder e elementos desabilitados.

**Tipografia.** Uma família: Inter. Títulos e destaques em Bold, Extra bold ou Black; subtítulos em Medium; texto corrido em Light ou Regular. Escala do Style Guide: 30, 24, 20, 16, 14, 12, 10 e 7,5px. Use só tamanhos pares; 7,5px existe no arquivo (legendas de modalidade) mas fica abaixo do legível — evite. O logotipo usa Nasalization, só dentro do arquivo do logo.

**Espaçamento e forma.** Paddings de 10–16px (`space-10`, `space-12`, `space-16`), gap de 8px entre label e campo. Cantos: `radius-7` nos botões principais, `radius-8` em campos, cards, modais e notificações, `radius-4` em checkbox e botões compactos, pílula só no botão Entrar. Sombras discretas: `shadow-card` em modal e notificação, `shadow-hover` no hover do botão.

**Componentes.** Botao, BotaoCompacto, BotaoEntrar, Checkbox, Radio, Toggle, CampoTexto, Selecao, CampoLogin, BarraNotificacao, Modal, AvisoSistema e MenuItem. Os estilos estão em `components/bundle.css` (classes `ps-*`, CSS puro sem JavaScript); cada pasta em `components/` traz a prévia e as regras de uso.

## Iconografia

Ícones de traço, 16px nos botões, menus e avisos, 24px nas notificações e na navbar mobile, sempre na cor do texto ao lado (ou na cor de sinal, nas notificações). No Figma vêm de bibliotecas abertas (Font Awesome, Material Symbols, Hugeicons, Ionicons); os das prévias aqui são ilustrativos. O ícone do app é o “E” do logotipo — três barras, a do meio em degradê — em `assets/Logos`.

## Para quem for prototipar com este sistema

1. Leia `tokens.json` (cores, tipos, espaçamentos, raios, sombras) e use os tokens por nome.
2. Carregue `components/bundle.css` e monte as telas com as classes `ps-*`; leia o README de cada componente antes de usar.
3. Logo e ícone: só os arquivos de `assets/Logos`, nas versões descritas lá.
4. Ainda não trazidos do Figma: navbar mobile (Consultas, Clientes, Relatórios, Menu), botões de cabeçalho (sair, notificações, configurações, trocar filial), filtros de entregador/prestador, contadores de pedidos (separação, atraso, ocorrência) e as legendas de modalidade. Consulte o Figma para esses.
