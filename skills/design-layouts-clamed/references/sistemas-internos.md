# Sistemas internos — Central CLAMED, E-Comm ADM, ALOMED, CDV, PULSE e portal-supply-chain

Quem usa: colaboradores (atendentes, operadores, analistas, gestores) que passam horas nas telas repetindo tarefas. Eficiência, clareza dos dados e prevenção de erro pesam mais do que impacto visual.

## Base visual

- **Central CLAMED:** use o design system em `references/central-clamed/` (tokens, componentes e regras), seguindo `USO.md`.
- **ALOMED, PULSE e CDV:** use o design system de cada um em `references/alomed/`, `references/pulse/`, `references/cdv/` (relayout) ou `references/cdv-antigo/` (telas atuais), seguindo o `USO.md` da pasta. Cada sistema tem seu próprio tom (por exemplo, o CDV usa "carrinho", não "sacola"); siga o README dele.
- **portal-supply-chain:** o projeto tem workbook próprio e ele manda. Siga `references/portal-supply-chain/USO.md`; as heurísticas abaixo valem como checklist.
- **E-Comm ADM:** siga o padrão já existente no sistema. Sem referência disponível, use o design system da Central CLAMED como base e registre isso na autorrevisão.
- Siga o padrão já existente no sistema: sidebar, cabeçalho, tabelas, abas, modais de confirmação, modal de sessão expirada.
- Projete para desktop primeiro (1366px a 1920px). Considere telas menores só quando o sistema também for usado em notebook pequeno ou tablet.

## Exemplos por heurística

1. **Visibilidade** — tabela vazia com mensagem e próximo passo; feedback após salvar, excluir ou exportar; filtros aplicados sempre visíveis; status de registros e processos fáceis de identificar.
2. **Mundo real** — termos do negócio que o colaborador usa (pedido, romaneio, loja, conveniado), sem IDs internos, nomes de tabela ou códigos de erro crus.
3. **Controle** — limpar filtros em um clique; descartar edição sem efeito colateral; ações em massa revisáveis antes de confirmar.
4. **Consistência** — botão principal, filtros e paginação nas mesmas posições em todas as telas do sistema.
5. **Prevenção** — confirmação antes de excluir, deixando claro o que será afetado; máscaras em CPF, CNPJ e datas; ações sem permissão desabilitadas com o motivo ou ocultas, conforme o padrão do sistema.
6. **Reconhecimento** — selects e buscas com sugestões em vez de digitar códigos; contexto visível (qual loja, período ou registro está sendo visto).
7. **Eficiência** — ações em massa; ordenação e busca nas tabelas; exportação quando o dado for usado fora do sistema; filtros lembrados quando fizer sentido; navegação por teclado (Tab, Enter) nos formulários.
8. **Minimalista** — colunas da tabela só com o que ajuda a decidir; informações secundárias no detalhe ou em expansão, não na listagem.
9. **Erros** — em falha de processo ou integração, informar se dá para tentar de novo ou a quem recorrer.
10. **Ajuda** — critérios de prioridade, permissões e prazos explicados no ponto de uso.

## Atenção extra

- Colunas numéricas alinhadas à direita; datas e valores com largura previsível.
- Testar tabelas com muitas linhas, nomes longos e campos vazios.
- Indicar no protótipo quais elementos dependem de permissão por cargo ou grupo.
