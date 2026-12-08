# Como usar o design system Drogaria Catarinense nos protótipos

Leia `README.md` (tom, cores, tipografia, espaçamento, ícones e pendências) e `componentes.md` antes de montar a tela.

## Versão mais recente

A fonte oficial é o design system publicado em https://claude.ai/artifact/HFZjqYCK1XicFoC718Zwic. Se a ferramenta de artefatos estiver disponível, leia o `project/README.md` dele com a ação "read" antes de começar; se algo divergir da cópia desta pasta, a versão publicada vale. Sem acesso, use esta cópia.

## Montagem do protótipo (um único arquivo HTML)

1. Cole **inteiros**, num `<style>`: `tokens.css` e depois `bundle.css` (o bundle já carrega a Manrope do Google Fonts). Não reescreva nem "aproxime" esses arquivos.
2. Envolva a página em um elemento com a classe `ds-root` e use as classes dos componentes (`.btn .btn-primario`, `.btn-secundario`, `.btn-negativo` etc.), conforme `componentes.md`.
3. Estilos novos só com as variáveis do `tokens.css` (`var(--azul-300-dc)`, `var(--espaco-16)`, `var(--raio-12)`...) e as classes de texto (`.t-titulo-desktop`, `.t-preco-mobile` etc.). Nada de cor, fonte ou espaçamento solto.
4. Componentes que ainda não existem no sistema (header, card de produto, alertas: ver "Pendências" no README): monte com os tokens e registre na autorrevisão em "Para validar com UX".

## Regras que vêm do design system

- Mobile primeiro: margem lateral `espaco-16`, 16px entre blocos no mobile e 24px no desktop.
- Raio 8px em botões, 12px em cards, 16px em blocos de imagem e chips.
- Ícones: Tabler, 24px por padrão, contorno no estado padrão e preenchido no ativo/hover. Use SVG com `stroke="currentColor"`; não invente ícones nem aproxime o logo.
- Contraste: respeite os alertas de contraste do README.
- Campo com botão ao lado (CEP, cupom, busca): label acima, input e botão numa mesma linha flex com a mesma altura, mensagem abaixo. Nunca alinhe com deslocamento fixo.
