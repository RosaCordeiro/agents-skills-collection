# CDV — Design System (antigo)

Identidade visual atual (antiga) do **CDV — Central Digital de Vendas**, o sistema interno de televendas da CLAMED. Este é o style guide que está em produção hoje, com a paleta oficial Alômed e a tipografia Manrope. Serve de referência para manutenção das telas atuais e para comparar com o redesign na nova identidade CLAMED.

Fonte: arquivo Figma *Central-Digital-de-Vendas*, página **02.01 Style Guide** e as 16 variáveis de cor da *Collection 1*.

## Fundamentos de conteúdo

- O sistema é usado por atendentes de televendas: textos curtos, diretos e operacionais ("Novo pedido", "Consultar pedidos", "Cliente").
- Escreva **CLAMED** sempre em caixa alta. O nome do sistema aparece como **CDV** ou **Central Digital de Vendas**.
- Use português do Brasil, verbo no infinitivo em botões ("Finalizar pedido") e frases sem jargão técnico em mensagens de erro.

## Fundamentos visuais

**Cor.** A base é verde. Use `verde-400` e `verde-300` para áreas estruturais escuras (menu lateral, cabeçalho, blocos de destaque), `verde-200` para a ação primária e `verde-claro-*` como acento. Vermelhos são só para erro, alerta e ações destrutivas. A escala de cinza cuida de texto (`cinza-500`, `cinza-400`), bordas (`cinza-300`, `cinza-200`) e fundos (`cinza-100`, `branco`).

Pares de contraste do style guide e o que eles aguentam:

| Fundo | Texto | Razão | Uso |
| --- | --- | --- | --- |
| `verde-400` | `cinza-100` | 12,4:1 | qualquer tamanho |
| `verde-300` | `cinza-100` | 9,3:1 | qualquer tamanho |
| `verde-200` | `branco` | 4,8:1 | qualquer tamanho |
| `verde-100` | `cinza-100` | 3,4:1 | ⚠️ só 24px+ |
| `verde-400` | `verde-100` | 3,7:1 | ⚠️ só 24px+ |
| `verde-400` | `verde-claro-100` | 5,8:1 | qualquer tamanho |

Os dois pares marcados vêm do style guide original e falham para texto pequeno (WCAG AA pede 4,5:1).

**Tipografia.** Família única: **Manrope** (Google Fonts). Títulos e destaques em SemiBold, Bold ou ExtraBold (`titulo-30`, `titulo-24`, `titulo-20`); subtítulos em Medium (`subtitulo-16`); textos corridos em ExtraLight, Light ou Regular (`texto-14`, `texto-12`, `texto-10`). O tamanho `legenda-7-5` só existe para a assinatura da logo — em telas, o mínimo é 10px e os tamanhos são sempre pares.

**Espaço e forma.** Ritmo curto: `space-4` entre itens lado a lado, `space-8` entre linhas, `space-16` entre título e conteúdo, `space-40` entre seções. Cards e botões com `radius-8`; cards levam `sombra-card` e borda 1px `grafite`.

## Logo

Três versões em *Logos*: **Principal** (marca `verde-300`, assinatura `grafite`, para fundos claros), **V2** (marca `verde-claro-100`, assinatura branca, para fundos `verde-400`/`verde-300`) e **Negativo** (toda branca, para fundo `grafite` ou fotos escuras). A marca é a sigla CDV desenhada em traço contínuo com pontas arredondadas; nunca redesenhe, recolora fora dessas três versões ou separe a assinatura.

## Iconografia

O style guide antigo não define um set de ícones nem componentes (a página *01.01 Componentes* está vazia). Para ícones, siga traço simples e monocromático em `cinza-500`, `branco` ou `verde-200`, sem preenchimentos coloridos.

## O que ainda não está aqui

Componentes (botões, campos, tabelas, menu lateral) não estão documentados no Figma do CDV antigo. Para trazê-los, é preciso partir de prints ou do código das telas atuais.
