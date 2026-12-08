---
name: pb-system-design-clamed
description: 'Desenha o system design de um sistema PowerBuilder + Sybase, de uma tela ou de um chamado em tres visoes visuais (arquitetura completa, camadas isometricas clicaveis e fluxo horizontal com objetos 3D), como pagina na casca de marca CLAMED. System design e arquitetura de software (camadas, objetos, fluxos), nao o visual de uma tela. Use quando o usuario pedir desenhar a arquitetura de um sistema PB, visao em camadas de uma tela, desenho de escopo de chamado, ou como window, DataWindow, procedure e tabela se relacionam. Tambem monta a visao tecnica de processo (desenho e passo a passo correlacionados) e o glossario. Nao usar para especificar chamado (skill especificacao) nem para prototipar o layout de uma tela (skill design-layouts-clamed, do plugin clamed-dev; para tela PB nova, clamed-pb:criar-objeto).'
---

# System design em três visões — CLAMED

Produz **uma página publicada como artefato**, na casca do padrão CLAMED, com três desenhos feitos à mão em SVG e uma aba de decisões. Serve para entender escopo antes de desenvolver, em qualquer escala: um sistema inteiro, uma aplicação ou a arquitetura interna de um caso de uso.

Use quando pedirem: system design, desenho de arquitetura, visão em camadas, "como isso se relaciona", "desenha o escopo", "quero ver as camadas desse caso de uso", ou um desenho técnico e outro didático do mesmo sistema.

Além das três visões, a skill monta a **visão técnica de processo** (seção 7) quando o assunto é um fluxo de código, e todo desenho leva **glossário** (seção 8).

A casca (logo, capa, abas, tema claro e escuro, rodapé) vem da skill `padrao-artefatos-clamed`: carregue-a e cole `base.css` e `logos_datauri.css`. Três exceções valem aqui, porque foram pedidas pelo dono do padrão: ícones e linhas curvas são permitidos nos diagramas, a transição curta no destaque de camada é permitida, e o modo "Apresentar" só entra quando o conjunto estiver fechado.

## 1. Como conduzir a conversa

1. **O usuário define primeiro.** Não saia buscando em e-mails, chats ou agenda. Pergunte o que existe e desenhe só o que ele disser.
2. **Levante o mínimo antes de desenhar:** quem usa, quais aplicações, por onde elas entram (rede, login), quais APIs, quais bancos, o que é legado e o que são sistemas de fora.
3. **Só tecnologia confirmada.** Mostre apenas as principais (ex.: Kafka, Sybase, Android, React + Node). O que falta decidir aparece como "a definir" ou "a confirmar", nunca inventado.
4. **Entregue cedo e itere.** Publique um rascunho v0.1 e republique no mesmo artefato a cada ajuste (v0.2, v0.3...). Mudanças pequenas, uma por vez.
5. **Diga o que você assumiu.** Ao fim de cada entrega, liste as escolhas suas que precisam de validação.
6. **Ofereça a revisão por persona.** Quando o usuário achar que está bom, simule um especialista (arquiteto de soluções, arquiteto de plataforma) vendo o desenho pela primeira vez: veredito, o que corrigir antes de apresentar, o que ajustar, o que pode ficar para outro desenho. Aplique só o que o usuário aprovar.
7. **Quando duas visões divergirem, avise** e alinhe as duas.

## 2. Código de cores (igual nas três visões)

| Cor | Token | Significa |
|---|---|---|
| Roxo | `--vio` | a construir |
| Azul | `--blu` | já existe |
| Tracejado, claro | — | em aberto ou futuro |
| Vermelho na seta | `--red` | ponto de risco |
| Lâmina vermelha fina | `--red` | rede segura (barreira), não é risco: diga isso na nota |
| Laranja | `--org` (novo: `#D9661F`, escuro `#FF9A4D`) | firewall e eventos em trânsito |
| Verde | `--grn` | login |
| Moldura âmbar tracejada | `--amb` | área monitorada |
| Cinza | `--dim` | fora da arquitetura |

Não use âmbar forte para preencher camada: fica "amarelo queimado". Fundos de acento são sempre `color-mix(in srgb, var(--token) N%, var(--pnl))`, com **N nunca acima de 100** (passar de 100 vira preto). Nenhum hex fora do `:root`. Toda aba com desenho tem a sua própria legenda.

## 3. Visão 1 — Arquitetura completa

Mapa único, lido da esquerda para a direita, em colunas: **Quem usa → Aplicações → APIs → Integração → Dados e sistemas**.

- Cartões arredondados com ícone num quadradinho colorido à esquerda, título e subtítulo. Pessoas em formato de pílula. Apps com uma linha de tecnologia em mono embaixo.
- Ligações em curva (cúbica de Bézier), com seta, cinza. Tracejada quando provisória. Vermelha quando é risco, com rótulo.
- Rede interna como zona pontilhada que envolve tudo que está dentro dela; os apps entram por um único ponto (círculo com escudo).
- APIs agrupadas num bloco. O adapter aparece como divisão dentro de cada cartão de API (ícone de camadas), nunca como aplicação separada.
- Componente pequeno no meio de uma ligação (uma API de ponte) vira um selo redondo com `{ }` na linha, não um cartão.
- Monitoramento é uma moldura em volta da área monitorada, não um cartão.
- Sistemas de fora ficam num bloco próprio, cinza, rotulado "fora da arquitetura".
- Rótulos de linha em mono, maiúsculas, posicionados onde não cruzem cartões. Confira sempre no screenshot.

```python
def flow(x1,y1,x2,y2,cls=""):            # curva horizontal
    m=(x1+x2)/2
    return f'<path class="fl {cls}" d="M{x1} {y1} C{m} {y1},{m} {y2},{x2} {y2}" marker-end="url(#ah)"/>'

def card(x,cy,w,h,cls,icon,title,sub=None,tech=None,rx=14):
    y=cy-h/2; iy=cy-17 if not tech else y+12
    s =f'<rect class="cd {cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}"/>'
    s+=f'<rect class="tile {cls}" x="{x+11}" y="{iy}" width="34" height="34" rx="9"/>'
    s+=f'<use class="ic {cls}" href="#i-{icon}" x="{x+18}" y="{iy+7}" width="20" height="20"/>'
    # titulo em x+56; subtitulo 15px abaixo; tecnologia em mono no pe do cartao
    return s
```

Ícones: `<symbol viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">` desenhados à mão (pacote, código de barras, loja, caminhão, gráfico, monitor, celular, navegador, escudo, chave, chaves `{ }`, camadas, fluxo, cilindro, grade, terminal, cadeado, muro). A cor vem do `color` da classe.

## 4. Visão 2 — Camadas (pilha isométrica clicável)

Uma pilha por aplicação, lado a lado, cada uma num cartão com fundo azulado único.

- **Cada aplicação tem o seu próprio jogo de camadas.** Não force a mesma lista em todas.
- De cima para baixo: do equipamento do usuário até os bancos. Grupos típicos: equipamento do usuário · segurança e acesso · servidor · dados.
- **Dentro do mesmo grupo as placas se cruzam** (passo de 52 no viewBox). **Só grupos com título diferente são separados**, por um vão e uma linha pontilhada, com o título do grupo em mono no canto esquerdo.
- **Placas fatiadas** para o que é mais de um (APIs, bancos): fatias paralelas com um vão entre elas, cada uma com a sua cor. Fatia futura é clara e tracejada.
- **Placas finas** (espessura 2 a 5) para rede segura, firewall, login e adapter. O adapter fica colado logo abaixo das APIs (passo 36).
- Rótulo à direita de cada placa: nome em negrito e papel em uma linha. Ícone pequeno antes do nome nas camadas de segurança.
- **Clique:** a camada sobe 7px, ganha contorno na cor dela e as outras ficam com opacidade .38; embaixo da pilha aparece nome, descrição e etiquetas de tecnologia. Clicar de novo desfaz. Enter e espaço também funcionam.
- **"Destacar em todas":** fileira de botões por tipo de camada, que destaca a camada daquele tipo em cada pilha.

Geometria de uma placa (losango com espessura), centro `(cx,cy)`, `W=92`, `H=34`:

```python
T=(cx,cy-H); R=(cx+W,cy); B=(cx,cy+H); L=(cx-W,cy)
lerp=lambda a,b,f:(a[0]+f*(b[0]-a[0]), a[1]+f*(b[1]-a[1]))
dn=lambda p:(p[0],p[1]+th)                      # th = espessura (12 normal)
for k in range(n):                             # n fatias; n=1 e a placa inteira
    f0=k/n+(g if k else 0); f1=(k+1)/n-(g if k<n-1 else 0)   # g=0.035 e o vao
    A0,A1=lerp(T,L,f0),lerp(T,L,f1); C0,C1=lerp(R,B,f0),lerp(R,B,f1)
    lado_esq=[A1,C1,dn(C1),dn(A1)]             # mix m+10
    lado_dir=[C0,C1,dn(C1),dn(C0)]             # mix m+22
    topo    =[A0,C0,C1,A1]                     # mix m, classe "tp <cor>"
```

`m = min(22 + profundidade*5, 62)`: mais escuro quanto mais fundo. Desenhe da última camada para a primeira, para as de cima cobrirem as de baixo. Entre grupos: `cy = cy_anterior + H + th + 94`. Labels em `cx+116`. ViewBox de 380 de largura por pilha.

## 5. Visão 3 — Camadas micro, na horizontal

Para um fluxo curto que fica fora das pilhas (ex.: Bancos → API de ponte → Kafka → Outros sistemas). Quatro a cinco objetos 3D em linha, sobre o mesmo fundo azulado, cada um com sombra elíptica, nome e papel embaixo, ligados por setas com verbo em mono ("lê", "publica", "consomem").

Objetos, todos em vetor com três tons (topo `m-16`, frente `m`, lado `m+22`):

- **Banco:** cilindro em três discos; um segundo cilindro tracejado e vazio atrás para o banco futuro.
- **API ou serviço:** computadorzinho (caixa da tela, tela interna clara com `{ }`, pé e base).
- **Eventos:** pessoinha de boné segurando uma cartinha, com outras em trajetória pontilhada. Cartinhas e boné em laranja.
- **Outros sistemas:** PCzinhos cinza com o nome na tela.

```python
def box(x,y,w,h,d):      # caixa obliqua: frente + topo + lado direito
    k=d*0.6
    topo =[(x,y),(x+d,y-k),(x+w+d,y-k),(x+w,y)]
    lado =[(x+w,y),(x+w+d,y-k),(x+w+d,y+h-k),(x+w,y+h)]
    frente=(x,y,w,h)
def disc(cx,y,rx,ry,h):  # corpo: M cx-rx,y v h a rx,ry 0 0 0 2rx,0 v -h z ; topo: elipse
    ...
```

Apoie cada objeto na sombra: confira no screenshot que nada ficou flutuando.

## 6. As três escalas

| Escala | Visão 1 mostra | Visão 2 empilha | Visão 3 encadeia |
|---|---|---|---|
| Sistema | pessoas, apps, APIs, bancos, legado, sistemas de fora | onde cada parte roda, por app | conexão de dados externa |
| Aplicação | telas, módulos, serviços e dependências | interface, lógica, dados locais, rede, API, adapter, banco | um fluxo ponta a ponta |
| Caso de uso | ator, entrada, caso de uso, portas e adaptadores | entrada (controller) · caso de uso · domínio · portas · adaptadores · infraestrutura | passos do fluxo: requisição → validação → regra → persistência → evento |

Em caso de uso, as dependências apontam para o domínio; diga isso na nota "Como ler".

### Em PowerBuilder + Sybase

Nas pilhas de um sistema PB, as camadas costumam ser: window e menu (tela) · DataWindow · objetos e funcoes da PBL · conexao com o banco · procedures e triggers · tabelas do Sybase. Use azul para o que ja existe no legado e roxo para o que o chamado vai criar ou alterar. Na visao completa, mostre os sistemas PB que gravam na mesma tabela como ponto de risco.

## 7. Visão 4 — Visão técnica de processo

Para quando o desenho precisa mostrar **um fluxo de código**: quem chama o quê, em que ordem, de qual objeto cada função é e em qual biblioteca esse objeto está. São **dois quadros correlacionados, lado a lado**: o **desenho** (quem) e o **passo a passo** (quando). Não substitui as visões 1, 2 e 3: entra como aba a mais ("Processo") quando o pedido é sobre um fluxo de código.

Padrão aprovado: `exemplo-visao-processo.html`, nesta pasta. **Leia o HTML, o CSS e o script dele antes de montar** e reproduza o padrão. O exemplo é de um chamado real; troque o conteúdo, mantenha a estrutura.

### 7.1 Quadro da esquerda — Desenho

- **Objeto** é um contêiner (zona) com ícone de cubo, o nome e a biblioteca embaixo (ex.: "objeto · ge473.pbl"). As funções ficam **dentro** do objeto a que pertencem.
- **Função global** (sem objeto) fica num contêiner da **biblioteca**, com ícone de camadas: "biblioteca de funções globais".
- **Função** é um cartão com ícone `{ }`, o nome, **uma linha de descrição (até 8 palavras)** e uma linha em mono: `← chamada por X`. O chamador é o real, com a linha do código quando houver; chamador de fora do desenho é nomeado de verdade.
- **Tabela** é um cartão com ícone de grade. **Aplicação ou tela** que dispara o fluxo tem ícone de janela.
- **Cores:** azul = já existia; roxo = novo; moldura roxa tracejada com a etiqueta ALTERADA = existente alterado. Legenda com os ícones e as cores.
- **Setas curvas** com o verbo em mono (CHAMA, GRAVA, LÊ, ALIMENTA). **Selos laranja** para frequência ("1× POR NOTA", "POR LINHA").
- Cada cartão leva **etiquetas escuras com o número do passo** (ou dos passos) em que age, ex.: "2 · 9 · 11 a 13".

### 7.2 Quadro da direita — Passo a passo

Lista numerada das chamadas, **na ordem em que acontecem, lida do código-fonte**.

- Cada passo: `objeto.função(...)` em mono, uma frase do que faz e a etiqueta **existe**, **novo** ou **alterada**.
- **O recuo mostra a profundidade da chamada.** Retorno que muda o rumo do fluxo vira passo próprio, no nível do chamador.
- Repetição entra num bloco com borda à esquerda e título "Para cada ...".
- **O primeiro passo nomeia quem dispara o fluxo** (aplicação, tela ou objeto), conferido no código.
- Tabelas lidas ou gravadas aparecem na descrição do passo que as usa.

### 7.3 Correlação entre os quadros (obrigatória)

- Passar o mouse ou dar Tab num passo **destaca as caixas dele no desenho e apaga o resto**. Clicar fixa; clicar de novo solta. Clicar numa caixa destaca o primeiro passo dela. Enter e espaço funcionam nos passos.
- Cada caixa do desenho referencia seus passos por `data-steps="2 9 11"`; cada passo leva `data-step="2"`. O script só liga os dois, não conhece o conteúdo:

```javascript
var stage=document.getElementById('stage');
var groups=[].slice.call(document.querySelectorAll('.nd'));      // caixas: data-steps
var rows=[].slice.call(document.querySelectorAll('.step'));      // passos: data-step, tabindex=0
var lock=null;
function show(s){
  stage.classList.toggle('has-hl',!!s);                          // .has-hl .nd:not(.hl){opacity:.3}
  groups.forEach(function(g){g.classList.toggle('hl',!!s&&g.getAttribute('data-steps').split(' ').indexOf(String(s))>=0);});
  rows.forEach(function(r){r.classList.toggle('on',!!s&&r.getAttribute('data-step')===String(s));});
}
rows.forEach(function(r){
  var s=r.getAttribute('data-step');
  function toggle(){lock=(lock===s)?null:s;show(lock);}
  r.addEventListener('mouseenter',function(){if(!lock)show(s);});
  r.addEventListener('mouseleave',function(){if(!lock)show(null);});
  r.addEventListener('focus',function(){if(!lock)show(s);});
  r.addEventListener('blur',function(){if(!lock)show(null);});
  r.addEventListener('click',toggle);
  r.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
});
groups.forEach(function(g){g.addEventListener('click',function(){
  var s=g.getAttribute('data-steps').split(' ')[0];lock=(lock===s)?null:s;show(lock);});});
```

### 7.4 Layout

- **Lado a lado a partir de 1280px:** desenho à esquerda (`1.45fr`), passo a passo à direita (`1fr`, mínimo 400px), com o painel da direita **fixo (sticky)** e rolagem própria. **Abaixo de 1280px os quadros empilham.** Glossário e "Como ler" ficam abaixo, na largura toda.
- Tema claro e escuro com os tokens da casca de marca CLAMED (identidade da página gerada; não é o design system de nenhum produto). SVG com `viewBox`, dentro de contêiner com `overflow-x:auto` e `min-width`, para rolar em tela estreita.

### 7.5 Regras de conteúdo

- **Chamador, objeto dono, biblioteca e ordem saem de leitura do código** (grep e leitura do fonte), nunca de memória. O que não foi conferido aparece como **"a confirmar"**.
- **Parâmetros sob demanda.** Por padrão não mostre. **Pergunte antes se o usuário quer parâmetros.** Se quiser, acrescente a assinatura em mono abaixo do passo, ex.: `of_estado_liberacao(as_tipo_nf: string) → string`, marcando o que é passado por referência.
- O que existe mas fica fora do fluxo desenhado vai numa nota **"Fora do desenho"**, dentro de "Como ler".
- Antes de afirmar quem chama quem, releia o fonte: chamador deduzido pelo nome já errou antes.

### 7.6 Em PowerBuilder

- **Objeto** é NVO, window, menu ou função global (fontes `.sru`, `.srw`, `.srm`, `.srf`) dentro de uma **PBL**. A aplicação que dispara o fluxo é o `.sra` ou a window.
- **Confira no fonte, com o MCP PBG:** `pbg_search` para achar a chamada, `pbg_read_object` para ler o objeto e a linha, `pbg_where_used` para o chamador. Dono e biblioteca vêm de `pbg_list_objects` ou do caminho do fonte.
- No legado, `of_` costuma ser função de objeto e `gf_` costuma ser função global. É convenção observada: confirme no fonte antes de afirmar.
- Tabelas e colunas do desenho e do glossário: confira no Sybase de homologação (MCP `user-sybase-hmg`) ou no `sybase-objects`.

## 8. Glossário

Todo system design leva um glossário, **obrigatório na visão técnica de processo**. É uma tabela com três colunas: **termo ou valor | significado | onde aparece** (número do passo ou nome da caixa).

- **Todo código curto que aparece no desenho ou nos passos precisa estar no glossário:** valores de parâmetro e de estado (ex.: N, I, G), flags (ex.: `stattx = X`), siglas de tipo de documento ou de nota (A1, YB, ZV...), tipos de imposto (CBS1, IB1S...), variáveis booleanas do fluxo, siglas de tabela, sistema e interface, biblioteca (PBL).
- **Sem termo órfão:** o glossário não lista o que o desenho não usa.
- **Cada item cita a fonte** (tabela e coluna, função ou spec). Valor sem definição vira **"a confirmar"**, nunca inventado.

## 9. Abas da página

1. **Visão técnica** (abre primeiro): frase de leitura, o desenho, legenda, legenda escrita do desenho e notas "Como ler", incluindo o que o desenho não mostra.
2. **Camadas:** frase de leitura, botões "Destacar em todas", as pilhas, legenda, a visão horizontal e notas.
3. **Decidido e em aberto:** duas tabelas (decisão e o que significa; ponto e situação) e uma nota com o limite do rascunho. Atualize a cada decisão nova.
4. **Processo** (opcional, quando o pedido é um fluxo de código): a visão técnica de processo da seção 7, com desenho e passo a passo lado a lado.

Toda página leva o **glossário** da seção 8, abaixo do último desenho.

Capa com a tese em uma frase, versão do rascunho e data. Rodapé com origem, data e versão.

## 10. Construção e teste

1. Gere o HTML com um script Python que monta as strings de SVG (um módulo por visão) e junta com o CSS da casca. É o que permite ajustar uma coordenada e republicar em segundos.
2. SVG com `viewBox`, largura 100%, dentro de um contêiner com `overflow-x:auto` e `min-width`, para rolar em tela estreita em vez de encolher o texto.
3. Texto do SVG com classes da página (`.t1` 12,5–13px semibold, `.t2` 11px, `.t3` mono 9,5px). Nada de `<style>` dentro do SVG.
4. Teste com Playwright antes de publicar: tema claro, tema escuro, 620px de largura, cada aba, e um clique em camada. Console sem erro. Olhe o screenshot: sobreposição de rótulo é o defeito mais comum.
5. Teste de fumaça: um fechamento de script por bloco e saldo zero de `div`, `section` e `span`.
6. Publique como artefato e republique sempre no mesmo, informando a versão anterior.
7. Ao fechar uma visão, registre no projeto um índice com link, estilo aprovado, decisões e pontos em aberto.
8. Visão técnica de processo: parta da estrutura de `exemplo-visao-processo.html`. Teste a correlação por mouse, Tab e clique, em tela larga (1280px ou mais) e estreita, claro e escuro.

## 11. Checklist

- [ ] Só o que o usuário definiu; tecnologias confirmadas; o resto marcado como a definir
- [ ] Código de cores respeitado e legenda em cada aba
- [ ] Nenhuma aplicação acessando banco direto sem que isso esteja marcado como risco
- [ ] Adapter dentro da API; ponte como selo na linha; monitoramento como moldura
- [ ] Pilhas: cruzam dentro do grupo, separam só entre grupos; fatias com vão
- [ ] Clique e "Destacar em todas" funcionando, inclusive por teclado
- [ ] Objetos 3D apoiados na sombra; setas com verbo
- [ ] Aba "Decidido e em aberto" atualizada
- [ ] Claro, escuro e 620px conferidos em screenshot
- [ ] Lista do que foi assumido entregue ao usuário
- [ ] Desenho e passo a passo lado a lado, correlacionados por número, com destaque funcionando por mouse, Tab e clique
- [ ] Função dentro do objeto dono, biblioteca no contêiner, "chamada por" conferido no código
- [ ] Parâmetros só quando o usuário pediu
- [ ] Glossário completo e sem termo órfão
- [ ] Capturas conferidas em tela larga e estreita, claro e escuro
