# Canais de venda — apps e sites PP/DC

Quem usa: cliente final, de qualquer idade e nível de familiaridade com tecnologia, muitas vezes no celular e com pressa. Clareza de preço, confiança e poucos passos até a compra pesam mais do que qualquer outra coisa.

## Base visual

- Os valores vêm do design system de cada bandeira: **Preço Popular** em `references/pp/` e **Drogaria Catarinense** em `references/dc/`. Leia o `USO.md` da bandeira antes de montar a tela e use os tokens dela; não use cores, fontes ou espaçamentos de memória.
- Os dois sistemas têm a mesma estrutura (Manrope, mesmos espaçamentos, raios e componentes); mudam as cores de marca (PP: escala `verde` + `vermelho`; DC: escala `azul` + `laranja`). Quando o protótipo servir às duas bandeiras, monte com uma e troque o `tokens.css` para gerar a outra.
- Projete primeiro para mobile (~360px); depois verifique o desktop no site.
- Toasts e alertas usam os tokens `alerta-*`, independentes da cor da bandeira.

## Termos padrão

- "sacola", nunca "carrinho".
- "Retirar na loja", "receber em casa", "loja favorita".

## Exemplos por heurística

1. **Visibilidade** — toast ao adicionar à sacola; contador da sacola atualizado; etapa atual visível no checkout; status do pedido claro.
2. **Mundo real** — linguagem do cliente, sem SKU, códigos de status ou nomes de sistema; preço "de/por" e economia em reais fáceis de entender.
3. **Controle** — remover item da sacola pode ser desfeito; editar endereço ou pagamento sem perder o resto do checkout.
4. **Consistência** — botão principal sempre com a cor da bandeira e na mesma posição; mesmos cards de produto em listagens e buscas.
5. **Prevenção** — máscaras em CPF, CEP, telefone e cartão; alerta antes de prazo de retirada longo ou de item sem estoque na loja escolhida.
6. **Reconhecimento** — endereços, cartões e loja favorita salvos para escolher, em vez de redigitar.
7. **Eficiência** — recomprar, endereço padrão, menos etapas até finalizar o pedido.
8. **Minimalista** — uma ação principal por tela; preço e botão de compra em destaque; nada que distraia no checkout.
9. **Erros** — pagamento recusado diz o motivo provável e como resolver, sem apagar os dados do pedido.
10. **Ajuda** — regras de receita, PBM, convênio e prazo de retirada explicadas no ponto em que aparecem.

## Atenção extra

- Área de toque confortável (mínimo ~44px) e contraste legível, pensando também em quem usa celular simples ou tem pouca familiaridade.
- Produtos que exigem receita ou têm restrição de venda precisam deixar a regra clara antes da compra.
