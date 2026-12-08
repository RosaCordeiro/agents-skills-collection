---
name: design-layouts-clamed
description: 'Design de layouts novos na CLAMED: checklist de design (heuristicas de Nielsen + Gestalt) para criar e revisar prototipos de tela, fluxo, relatorio, tabela, filtro ou modal, em canais de venda (PP e DC) e sistemas internos (Central CLAMED, E-Comm ADM, ALOMED, CDV, PULSE e portal-supply-chain). Respeita o workbook do proprio projeto quando ele existe (portal-supply-chain). Use quando o usuario pedir para prototipar, montar, desenhar ou mockar tela, ou revisar a UX/UI de prototipo, print ou tela pronta, mesmo sem citar o checklist, ou /clamed-dev:design-layouts-clamed. Nao usar para implementar a tela no codigo (skill frontend) nem para desenhar arquitetura (skill system-design-clamed) nem para documento analitico de leitura em tela, como organograma, assessment ou painel de comite (skill padrao-artefatos-clamed).'
claude-model: sonnet
---

# Design de layouts novos — checklist para protótipos

Esta skill garante que todo protótipo feito em artefato — por designer ou por dev — já nasça seguindo os padrões de UX/UI da CLAMED e termine com uma autorrevisão curta. O protótipo depois passa pela revisão de UX; a skill não substitui essa revisão, mas faz o protótipo chegar sem os problemas básicos, para que a revisão foque em fluxo e regra de negócio.

## Fronteiras com skills parecidas

Design system (o visual de um produto: tokens, componentes, tipografia) e system design (a arquitetura de software) são coisas diferentes. Esta skill cuida do primeiro.

| Pedido | Skill |
|---|---|
| Prototipar ou revisar o layout de uma tela de produto (canal de venda ou sistema interno) | **esta skill** |
| Desenhar arquitetura, camadas, fluxo entre componentes de software | `system-design-clamed` (visual) e `arquitetura` (documento ARCH) |
| Documento analítico para leitura em tela e aprovação (organograma, assessment, roadmap, painel executivo de comitê) | `padrao-artefatos-clamed` |
| Escrever o código da tela (Vue, React, TypeScript) | `frontend`, seguindo o layout aprovado aqui |

Na dúvida entre tela de produto e documento executivo: se a pessoa vai **operar** a tela (filtrar, cadastrar, excluir, comprar), é esta skill; se vai **ler e decidir**, é a `padrao-artefatos-clamed`. Pergunte uma vez se ainda não der para saber.

## Passo 0 — Quem manda no visual

Antes de escolher qualquer design system, descubra de qual projeto é a tela e procure o **workbook do próprio projeto** (arquivo `.ai/context/tokens.md`, pasta `.ai/rules` e o `CLAUDE.md` do repositório). Vale a primeira linha que se aplicar:

| Prioridade | Quem manda | O que a skill faz |
|---|---|---|
| 1º | Workbook do projeto (hoje: **portal-supply-chain**) | Segue o workbook: tokens, modelos de tela, menu e regras vêm dele. A skill entra só como checklist e autorrevisão. Leia `references/portal-supply-chain/USO.md`. |
| 2º | Design system do produto em `references/` (Central, PP, DC, ALOMED, PULSE, CDV) | Fluxo normal abaixo. |
| 3º | Nenhum dos dois | Pergunte uma vez qual produto é. |

Regras para o 1º caso:
- Não cole `tokens.css` nem bundle de outro design system, e não troque cor, classe ou modelo por equivalente "da skill". Se o workbook e esta skill divergirem, o workbook vence.
- Continuam valendo o checklist de Nielsen e Gestalt, os dados fictícios, os estados (carregando, vazio, erro, sucesso) e a autorrevisão.
- Não copie valores do workbook para dentro da skill. A fonte é o repositório do projeto; se o arquivo não existir na versão que você tem, diga isso e pergunte, em vez de usar valores de memória.
- Tela de projeto sem workbook ainda cai no 2º caso.

## Fluxo

1. **Identifique o contexto** e leia o arquivo de referência correspondente antes de começar:
   - **Canal de venda** (app ou site PP/DC, voltado ao cliente final) → `references/canais-de-venda.md`
   - **Sistema interno** (Central CLAMED, E-Comm ADM, ALOMED, CDV, PULSE ou portal-supply-chain) → `references/sistemas-internos.md`

   Depois, carregue o **design system do produto**, quando houver:
   - **Central CLAMED** → `references/central-clamed/USO.md` (ele indica os demais arquivos da pasta)
   - **Preço Popular** → `references/pp/USO.md`
   - **Drogaria Catarinense** → `references/dc/USO.md`
   - **ALOMED** → `references/alomed/USO.md`
   - **PULSE** → `references/pulse/USO.md`
   - **portal-supply-chain** → `references/portal-supply-chain/USO.md` (aponta para o workbook do repositório; não há design system para colar)
   - **CDV** → telas novas ou do relayout: `references/cdv/USO.md`; ajustes em telas que ainda estão no visual antigo: `references/cdv-antigo/USO.md`. Na dúvida, pergunte qual das duas.

   Se não der para saber o contexto ou a bandeira e isso mudar o resultado, pergunte uma vez antes de começar. Se a tela fizer parte de um produto existente, siga o padrão dele em vez de criar outro.
2. **Monte o protótipo aplicando o checklist abaixo** e as particularidades do contexto desde o início, não como correção no final.
3. **Termine com a autorrevisão** no formato definido em "Autorrevisão".

Se o pedido for só revisar (print, link ou tela já pronta), leia a referência do contexto e pule para a autorrevisão, avaliando o material recebido.

## Regras comuns de construção

- Declare cores e tokens como variáveis CSS no topo (`:root`), nunca valores soltos no código. Assim é fácil conferir os valores no DevTools e trocar quando houver tokens oficiais.
- Use os tokens do style guide do contexto quando estiverem disponíveis; não invente equivalentes.
- Reaproveite componentes e padrões que já existem (botões, inputs, tabelas, modais, toasts) em vez de criar variações.
- Tamanhos de fonte sempre pares (10, 12, 14, 16, 18…), nunca ímpares. Se um token oficial do design system for ímpar ou fracionado (7,5px, 11px, 13px), use o par mais próximo (7,5px → 8px) e registre a troca na autorrevisão. Não reescreva o `tokens.css`: o `USO.md` do produto manda colá-lo inteiro, e ele prevalece sobre esta regra em tudo o que não for tamanho de fonte novo.
- CLAMED sempre em caixa alta.
- O vocabulário muda por contexto: nos canais de venda PP/DC o termo é "sacola"; no CDV (sistema interno) é "carrinho". Siga o README do produto.

## Checklist — heurísticas de Nielsen

Os exemplos específicos de cada heurística estão no arquivo de referência do contexto.

1. **Visibilidade do estado do sistema** — carregando, sucesso, erro e vazio previstos; toda ação tem feedback; a pessoa sabe onde está no fluxo.
2. **Correspondência com o mundo real** — linguagem de quem usa, sem jargão técnico ou interno; datas, horas e valores no formato brasileiro (R$ 1.234,56; 17/11/2026).
3. **Controle e liberdade do usuário** — voltar, cancelar e fechar sempre disponíveis; ações podem ser desfeitas ou revisadas antes de confirmar.
4. **Consistência e padrões** — mesmos componentes, posições e nomes para as mesmas ações em todo o produto.
5. **Prevenção de erros** — máscaras e validação nos campos; confirmação antes de ações irreversíveis; botão desabilitado deixa claro o que falta.
6. **Reconhecimento em vez de recordação** — opções e dados salvos visíveis para escolher; contexto visível na tela; rótulos sempre visíveis, sem depender só de placeholder.
7. **Flexibilidade e eficiência de uso** — atalhos para o que é recorrente; nenhum passo ou campo desnecessário.
8. **Design estético e minimalista** — uma ação principal por tela; hierarquia clara; nada que não ajude na decisão.
9. **Reconhecer, diagnosticar e recuperar-se de erros** — a mensagem diz o que aconteceu e o que fazer, aparece perto do campo e mantém o que já foi digitado.
10. **Ajuda e documentação** — regras de negócio explicadas onde a dúvida surge (texto de apoio, tooltip), não em página ou manual externo.

## Checklist — Gestalt (critérios visuais)

- **Proximidade + Segregação** — o espaçamento agrupa o que é relacionado e separa claramente os grupos.
- **Semelhança** — elementos com a mesma função têm o mesmo visual; funções diferentes têm visual diferente (link não parece botão; status não dependem só da cor).
- **Continuidade** — alinhamento em grid consistente e ordem de leitura lógica.
- **Pregnância + Unidade/Unificação** — a tela é entendida de relance e mantém estilo coerente com o restante do produto.

## Uso real e segurança

- Textos e volume realistas, sem lorem ipsum; testar com nomes longos, valores altos e campos vazios.
- Somente dados fictícios: nada de dados reais de clientes, pacientes, conveniados ou colaboradores (LGPD e Norma de Uso de IA da CLAMED).
- Nenhuma senha, token, chave de API ou string de conexão no prompt ou no código. Use placeholders.
- O protótipo não é código de produção: serve como especificação visual e de comportamento.

## Autorrevisão

Ao entregar o protótipo (ou ao revisar um material), termine com uma revisão curta neste formato:

```
**Autorrevisão — checklist de design** ([canal de venda PP/DC | sistema interno: nome])
✅ Atendido: [heurísticas/critérios atendidos, em uma linha, só os nomes]
⚠️ Pendente:
- [Heurística ou critério] — [o que falta, em uma frase] — [sugestão de ajuste]
❓ Para validar com UX: [decisões que dependem de regra de negócio, permissão ou dado que não estava disponível]
```

Exemplo preenchido (tela de gerenciamento na Central CLAMED):

```
**Autorrevisão — checklist de design** (sistema interno: Central CLAMED)
✅ Atendido: Visibilidade, Mundo real, Controle, Consistência, Prevenção de erros, Reconhecimento, Minimalista, Erros, Ajuda; Proximidade, Semelhança, Continuidade, Pregnância
⚠️ Pendente:
- Eficiência — sem ação em massa nem ordenação por coluna — checkbox por linha e cabeçalhos clicáveis
- Tamanhos pares — o bundle da Central usa 13px e 15px no toast e no menu — mantido como está e registrado aqui
❓ Para validar com UX: permissão por cargo para adicionar/editar/excluir; token novo `--overlay` (não existe no sistema); "Desfazer" no toast de exclusão
```

Mantenha curto: liste em detalhe apenas o que está pendente. Não repita o checklist inteiro. Se nada estiver pendente, diga isso em uma linha. Antes de seguir para implementação, lembre que o link do protótipo deve ser anexado ao PBI e passar pela revisão de UX.
