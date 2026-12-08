# Como usar o design system CDV antigo (em produção) nos protótipos

Leia `README.md` (tom, cores, tipografia, forma e pendências) antes de montar a tela.

## Versão mais recente

A fonte oficial é o design system publicado em https://claude.ai/artifact/Vx3QkbKy9gVefVhgRJF9KA. Se a ferramenta de artefatos estiver disponível, leia o `project/README.md` dele com a ação "read" antes de começar; se algo divergir da cópia desta pasta, a versão publicada vale. Sem acesso, use esta cópia.

## Montagem do protótipo (um único arquivo HTML)

1. Cole **inteiro**, num `<style>`, o `tokens.css`. Não reescreva nem "aproxime" esses arquivos. Carregue as fontes indicadas no README pelo Google Fonts.
2. Este sistema ainda não documenta componentes: monte botões, campos, tabelas e modais com os tokens e os padrões descritos no README, e registre na autorrevisão em "Para validar com UX" os componentes que você criou.
3. Estilos novos só com as variáveis do `tokens.css` e as classes de texto `.t-*`. Nada de cor, fonte ou espaçamento solto.
4. Se precisar de um componente que não existe no sistema, monte com os tokens e registre na autorrevisão em "Para validar com UX".

## Regras gerais

- Respeite os alertas de contraste e os tokens marcados como legado no README.
- Campo com botão ao lado: label acima, input e botão numa mesma linha flex com a mesma altura, mensagem abaixo. Nunca alinhe com deslocamento fixo.
- Tabelas largas: confira a tela em 1024px; esconda colunas secundárias e mantenha a coluna de ação visível.

## Atenção: tamanhos de fonte ímpares

O sistema traz tamanhos ímpares (legenda-7-5 (7.5px)). Em telas novas, use o tamanho par mais próximo e registre a troca na autorrevisão.
