# Componentes — CDV (relayout)

Este sistema documenta os componentes, mas não traz folha de estilo pronta: monte cada um em HTML/CSS seguindo a anatomia descrita e usando só os tokens.

## Button

Botão de ação em três tipos: primário (`primary`), secundário (`card` com borda `border-field`) e lima (`lime`, só para novo pedido).

- Altura `control-height`, raio `radius-sm`, texto `label` (lima: Bold 700, texto `primary`).
- Um primário por contexto; Buscar, Consultar, Salvar, Copiar e Cancelar são secundários.
- Estados: primário hover `primary-hover`, pressionado `primary-active`, desabilitado `border-field`; secundário hover `surface-close` + borda `secondary-hover-border`, pressionado `secondary-active` + borda/texto `primary`; lima hover `lime-hover`.
- O consumidor fornece o rótulo e, no lima, o ícone de carrinho com +.

## ChatBubble

Balões do chat do WhatsApp, sobre a área `chat-bg` (raio `radius-md`, padding 16px, gap 8px).

- Cliente: `card`, à esquerda.
- Clara (assistente virtual): `title` com texto branco e rótulo “Clara”; hora em `insight-border`.
- Operador (“Você”): `chat-operator`, à direita. Oferta enviada: card branco raio `radius-sm` dentro do balão, com nome, preço e preço riscado.
- Texto 13–14px; hora `time` em `ink-muted`; largura máxima ~70–85% da área.

## Chip

Chip de filtro e escolha (componente `filtro tempo` no Figma): filas, forma de pagamento, filtros da seleção de produtos.

- Altura `control-height-sm`, raio `radius-chip`, texto `chip`.
- Inativo: `card` com borda `border-chip`, texto `ink-label`; hover `icon-hover` com texto `title`.
- Ativo: `title` com texto branco. Filtro de bandeira ativo usa as cores da bandeira (`pp-bg`/`pp-ink`, `dc-bg`/`dc-ink`); hover do DC é `dc-hover`.
- Contagem no rótulo com “·”: “Clara · 4”.

## IconButton

Botão só de ícone, 32×32 (`icon-button`; 28px nas sugestões), para adicionar, enviar oferta, novo desconto, substitutos, detalhes e quantidade.

- Fundo `surface-soft`, ícone `title`, raio `radius-sm`; hover `icon-hover`; pressionado `primary` com ícone branco.
- Variante fechar/recolher: fundo `surface-close`, ícone `ink-muted`, hover `close-hover`.
- Variante lixeira: fundo transparente, ícone `ink-muted`; hover `danger-hover` com ícone `error`.
- Sempre com `title` e `aria-label`.

## Input

Campo de texto de 44px (`control-height`) com borda `border-field`, raio `radius-md` e padding 0 14px.

- Label visível acima em `label` / `ink-label` quando o campo é obrigatório (com “*”); busca pode usar só placeholder + ícone de lupa 18px `ink-muted`.
- Máscaras: CEP `00000-000`, CPF `000.000.000-00`, CNPJ `00.000.000/0000-00`.
- Erro: mensagem abaixo em `error-text`, 12–14px.
- Foco: contorno 2px `primary`.

## MenuItem

Item do menu lateral recolhido (`menu/*` no Figma): 40×42px (`nav-item`), raio `radius-sm`, ícone 20px.

- Padrão: transparente, ícone `primary` (Configurações e Sair em `ink-muted`).
- Hover: `surface-close`.
- Ativo: `primary` com ícone preenchido branco (`aria-current="page"`).
- Ordem: Início, Atendimentos (só com chat), Novo pedido, Pedidos, Cliente · divisor · Manuais. Ativo é Atendimentos em conversas e no pedido vinculado; Novo pedido no pedido avulso.

## Segmented

Controle segmentado para escolhas exclusivas lado a lado: Entrega | Retirada, PP | DC (antes de vincular conversa), abas Detalhes | Promoção PBM.

- Grupo com borda `border-chip`, raio `radius-md`, padding 2px; itens de 34px com raio `radius-sm` e texto `chip`.
- Item ativo: `title` com texto branco; PP/DC ativos usam `pp-bg`/`pp-ink` e `dc-bg`/`dc-ink`.
- Inativo: transparente, texto `ink-label`; hover `icon-hover` (DC: `dc-hover`).

## StepCard

Card de passo do pedido: 1 Entrega, 2 Carrinho, 3 Cliente, 4 Pagamento.

- Card `card`, borda `border-card`, raio `radius-lg`, padding `space-6`, sombra `shadow-card`.
- Marcador 28px raio `radius-sm`: pendente `green-mid` com número; concluído `primary` com ✓; texto branco 14 ExtraBold.
- Título `card-title`; subtítulo opcional `subtitle` em `ink-subtle`.

## Tag

Tags e pills de status, raio `radius-pill`.

- Bandeira: `pp-bg`/`pp-ink` e `dc-bg`/`dc-ink`, texto `tag` (ExtraBold 11–12px).
- Desconto, prazo e “Cliente desde”: `success-bg` + `success-ink`, Medium 12px.
- Saldo baixo: `low-stock-bg`/`low-stock-ink`; sem saldo: `error-bg`/`error-ink`.
- Selos de produto: Farmácia Popular, Geladeira, Controlado, Portaria (cores no README).

## Toast

Toast de feedback conforme o Mapeamento de Toasts, no canto inferior direito do CDV (24px das bordas, até 420px).

- Card `card`, barra lateral 4px na cor do tipo, raio `radius-lg`, padding `space-4`, sombra `shadow-toast`; ícone 24px em círculo colorido; título Bold 14 na cor; corpo 14 `toast-ink`; X 16px.
- Tipos e duração: Sucesso `success` 3s, Nota `note` 4s, Alerta `alert` 6s, Erro `error` 8s.
- Até 3 empilhados (gap 8px), o mais recente no topo; mensagem igual reinicia o tempo; sem ponto final; nome de produto completo.
- Sucesso e nota com `role="status"`; alerta e erro com `role="alert"`.
