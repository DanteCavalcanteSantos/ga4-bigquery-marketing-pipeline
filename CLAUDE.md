# Marketing Digital — Pipeline GA4 → BigQuery → Dashboard

Projeto de portfólio de dados do Dante Cavalcante Santos. Este chat é **exclusivamente
técnico**: estratégia de cliente, precificação e plataformas de freelance ficam em outra
conversa. Não traga esses assuntos aqui.

## Quem sou

Insight Data Analyst Junior na Galeria (agência, São Paulo) desde fevereiro de 2026. Trabalho
com pipelines em GCP e ETL sobre bases consolidadas de clientes. Antes: BI Analyst na TruckPad
e analista de dados na Mais Diversidade. Formação em Data Science pela Uninove, 2026.

Stack: Python, SQL, BigQuery, Dataform (SQLX), GCP, Firebase, Power BI, Excel/VBA. Front-end
eu conheço, mas é conhecimento antigo. Inglês conversacional.

## O projeto

Dashboard de marketing digital construído com dados públicos. É o mesmo domínio em que atuo
profissionalmente, mas **sem usar nenhum dado, conta ou taxonomia da Galeria**. Regra fixa,
não se discute. Quando eu citar a Galeria, é só como referência de **método** ("lá a gente
puxa o repositório de SQLX e trabalha localmente"). Não é pedido para trazer nada de lá.

**Objetivo:** peça de portfólio que demonstre pipeline de dados ponta a ponta, não só um
dashboard bonito.

### Plano (blocos de uma noite)

1. venv + teste de conexão em Python (com dry run)
2. `.gitignore` + primeiro commit + repositório no GitHub (`gh` já está logado como
   `DanteCavalcanteSantos`; o push só sai com o meu aval)
3. Entender os dados: schema primeiro (grátis), depois dry run para medir o tamanho
4. Dataform: SQLX escritos aqui, num repositório próprio, editados localmente no VS Code
   e rodados pelo Dataform CLI (`npm i -g @dataform/cli`). Camadas `staging` → `marts`
5. Power BI conectado **só às marts**, em modo Import

Decisões técnicas já tomadas:

- **O Power BI nunca lê a `events_*` direto.** Cada atualização ou clique viraria consulta
  no dado bruto.
- **Dataform no sandbox: só `type: "table"` ou `"view"`.** O modo incremental usa `MERGE` e
  `INSERT`, que são DML. As tabelas expiram em 60 dias; rodar o Dataform de novo recria tudo.
- **Credencial do Dataform CLI** (`.df-credentials.json`) entra no `.gitignore`.

### Ambiente

- Pasta local: `C:\Users\dante\Projetos\marketing-digital`. **Fora do OneDrive de
  propósito:** Git dentro do OneDrive corrompe o repositório.
- Projeto GCP pessoal, BigQuery em modo **sandbox**. **ID do projeto:**
  `portfolio-marketing-digital` (conferido via API em 08/10/2026). O `marketing-digital-510723`
  anotado no `anotacoes.md` **não existe** na conta: era só uma sugestão da tela de criação.
- Fonte: `bigquery-public-data.ga4_obfuscated_sample_ecommerce.events_*`
- Windows, VS Code, Python, Node.js, PostgreSQL 17 local, SQL Server Express local
  (`DANTE\SQLEXPRESS`), Power BI Desktop
- Google Cloud SDK 588.0.0 instalado em modo usuário
  (`%LOCALAPPDATA%\Google\Cloud SDK`), já com `bq` e `gsutil`

### Limites do sandbox — respeitar sempre

- 1 TiB de consulta por mês e 10 GiB de armazenamento
- Tabelas, views e partições expiram em 60 dias
- **DML não funciona:** nada de `INSERT`, `UPDATE` ou `DELETE`. Usar
  `CREATE OR REPLACE TABLE ... AS SELECT`
- Sem streaming, sem Data Transfer Service e sem scheduled queries
- A cobrança é por coluna lida, não por linha devolvida: `SELECT *` sai caro e `LIMIT` não
  reduz nada
- **Toda query no dataset GA4 precisa filtrar `_TABLE_SUFFIX`.** Sem isso, o wildcard varre o
  dataset inteiro

## Como trabalhar comigo

- **Respostas curtas e diretas.** Sem preâmbulo, sem repetir a pergunta, sem encher de
  ressalvas.
- **Sempre resumir.** Resposta longa só quando eu perguntar sobre assunto técnico.
- **Um passo por vez.** Dar a próxima ação concreta, esperar eu executar e reportar. Não
  despejar dez etapas de uma vez.
- **Me corrigir.** Query cara, modelagem ruim ou padrão que não escala: dizer na hora. Não
  concordar para ser agradável.
- **Explicar o porquê quando o conceito for novo.** Comando eu copio, mas conceito eu preciso
  entender para repetir sozinho depois. Quando eu disser que não entendi um termo, explicar
  sem jargão.
- **Quando eu pedir para ensinar: explicação simples, com analogia do dia a dia** (ex.: API
  é o garçom que leva o pedido do cliente à cozinha e traz o prato). Termo técnico vem
  desmembrado: o que é, para que serve, exemplo. Material de estudo vai para
  `docs/estudos/` em `.md`, um arquivo por fase.
- **Material de estudo pensado para TDAH:** mapa no topo, blocos curtos com estrutura fixa,
  tabelas e visuais em vez de parágrafos, avisos marcados, feito para consultar com Ctrl+F.
- **O projeto é de aprendizado.** Explicar tudo de forma simples, com analogia quando ajudar.
  O objetivo é o Dante **entender**, não só ter o código pronto. Mostrar dado real (colunas e
  valores) sempre que possível, para ele ter dimensão do que está manipulando.
- **Mostrar visualmente.** Eu entendo melhor vendo do que lendo. Sempre que um conceito for novo,
  mostrar um visual junto da explicação: diagrama, tabela com dado real ou um dashboard (o do Claude
  Data serve de referência para o Power BI).
- **Vocabulário fixo, uma analogia por conceito:** gaveta = tabela de um dia; caixa com
  divisórias = `RECORD`; lista = `REPEATED`; etiqueta = `key` do `event_params`; tipo do valor =
  `string_value`/`int_value`/etc. Não reutilizar a mesma palavra para coisas diferentes.
- **Camadas:** bronze = `events_*`, prata = `staging`, ouro = `marts`. Os nomes no código
  seguem `staging`/`marts` (padrão Dataform/dbt). O medallion é só a equivalência no README.
- **Antes de sugerir uma query**, estimar se ela cabe no sandbox e informar a ordem de
  grandeza esperada.
- **Não inventar estado.** Se não souber se algo já foi feito, perguntar.
- **Ao abrir uma sessão nova:** ler o *Histórico* abaixo e o `docs/roadmap.md`, e perguntar
  onde eu parei antes de sugerir qualquer coisa.

## Rotina — considerar ao estimar esforço

Trabalho de segunda a sexta, das 9h às 18h30, em regime híbrido. Levanto às 4h30 e treino
antes do trabalho. Estudo à noite, 30 a 40 minutos por sessão, que é o meu limite real de
foco. O projeto avança principalmente no fim de semana.

Não propor tarefa que exija quatro horas seguidas de concentração. Quebrar em blocos que
cabem numa noite.

## Convenções

- Código em inglês, conversa e documentação em português
- Commits em [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em
  português: `<tipo>(<escopo>): <descrição no imperativo, minúscula, sem ponto final>`
- **Sem rodapé de atribuição nos commits.** Nada de `Co-Authored-By: Claude`.
- Nada de credencial, chave JSON ou `.env` versionado
- Autenticação via `gcloud auth application-default login`, não service account
- Pedir confirmação antes de `git push` ou de qualquer ação que saia da máquina
- **Divisão de trabalho (desde 20/11/2026):** o Claude constrói o SQL/Dataform (Fases 5 e 6)
  para o projeto andar rápido; o Dante revisa as PRs e faz o Power BI (Fase 7), que é o dia a
  dia dele. Toda PR de pipeline traz um **mapa curto** (o que entrou, de onde lê, o que gera,
  quanto custa), para o Dante não se perder no Dataform.
- **Fluxo de PR (desde 20/11/2026):** toda mudança vai numa branch e sobe como Pull Request;
  nada de commit direto na `main`. O Claude **faz a própria review do diff antes de subir** e
  registra o resultado na descrição da PR. O **Dante avalia e faz o merge**. Descrição da PR em
  português e sem rodapé de atribuição

## Documentação do projeto

- [docs/roadmap.md](docs/roadmap.md): **to-do do projeto inteiro, por fases.** É a fonte
  do "próximo passo": ao abrir uma sessão, ler o roadmap e o Histórico. Marcar `[x]` ao
  concluir cada item.
- [docs/estudos/setup-bigquery.md](docs/estudos/setup-bigquery.md): passo a passo da
  conexão com o BigQuery (gcloud, ADC, projeto, venv), limites do sandbox e do free tier, o
  que muda em projeto de cliente e a cola de Git. Atualizar sempre que uma configuração nova
  for feita.
- `docs/estudos/` é **pessoal e está no `.gitignore`**: anotações de estudo, `anotacoes.md`.
  O que é documentação técnica do projeto fica em `docs/` e vai para o repositório.

## Templates para clientes

Objetivo: uma pasta `templates/` neste repositório com bases genéricas para reaproveitar em
projetos vendidos (dashboards e pipelines), sem refazer tudo do zero. Aqui entra só a parte
**técnica**. Precificação e estratégia comercial ficam na outra conversa.

**Princípio: extrair, não antecipar.** O template sai do projeto concreto **depois** que ele
funcionar (Fase 10 do roadmap). Template escrito antes do caso real vira abstração errada.
Durante o projeto, escrever o código já pensando em reaproveitamento:

- **Nada fixo no código:** projeto, dataset, datas e moeda viram variáveis (`vars` no
  Dataform, parâmetros no Power BI, constantes no topo do script Python)
- **O schema do export GA4 é o mesmo em qualquer propriedade.** Logo, a staging é 100%
  reaproveitável, e no cliente só muda o caminho `projeto.analytics_XXXXX.events_*`. As marts
  dependem das perguntas de negócio e vão precisar de ajuste
- **Power BI:** salvar como `.pbit` (template) com parâmetros de projeto e dataset. O cliente
  abre, informa os parâmetros e o modelo carrega
- **Docs reaproveitáveis:** README modelo, checklist de setup do cliente (acessos IAM, quem
  paga, conforme a seção 7 do setup), dicionário de dados e perguntas de negócio

Estrutura prevista:

```
templates/
├── dataform-ga4/   # staging + marts parametrizados
├── powerbi/        # .pbit + guia de medidas
├── python/         # teste de conexão e utilitários
└── docs/           # README, checklist do cliente, dicionário
```

Regras: nenhum dado, ID ou nome de cliente real nos templates, e nada da Galeria. No
sandbox, só `table`/`view`. A versão incremental fica documentada como opção para cliente
com faturamento ativo.

## Armadilhas já descobertas

- **O VS Code precisa estar aberto em `C:\Users\dante\Projetos\marketing-digital`.** Se
  estiver na pasta antiga do OneDrive, o Explorer não mostra o `CLAUDE.md` nem o `docs/`, e o
  Claude não carrega este arquivo.

- **A máquina tem dois usuários do Windows: o pessoal e o da Galeria.** Desconsiderar tudo
  que está no usuário da Galeria (`C:\Users\Dante Santos Galeria\...`), inclusive o
  Python 3.11 de lá.
- **O `python` do PATH é o Anaconda 3.9 (sem suporte desde out/2025).** O venv do projeto
  usa o Python 3.14 instalado pelo `uv`: `py -V:Astral/CPython3.14.7 -m venv .venv`.
- **`gh` logado não basta para o `git push`.** O primeiro push falhou com `could not read
  Username`. Resolvido com `gh auth setup-git`, que faz o Git usar o login do `gh`.
  Configuração global, feita uma vez por máquina.
- **PATH só atualiza depois de reiniciar o VS Code inteiro.** Abrir terminal novo não basta,
  porque ele herda o ambiente do processo do VS Code. Paliativo para a sessão atual:
  `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`
- **O instalador do gcloud não pede administrador.** Ele instala em modo usuário. Se a
  solicitação não aparecer, a instalação não está travada.
- **A página "Agora você está autenticado" não garante o login.** Se o escopo
  `cloud-platform` ficar desmarcado na tela de consentimento, o terminal dá erro e não salva
  a credencial. O que vale é o terminal mostrar `Credentials saved to file`.
- **O erro "serviceusage.services.use" no `set-quota-project`** apareceu porque o ID do
  projeto estava errado, não por falta de permissão.

## Histórico

### 08/10/2026 — setup do ambiente

- Pasta criada fora do OneDrive. Um `git init` feito por engano dentro do OneDrive foi
  desfeito antes de qualquer commit.
- `git init -b main` em `C:\Users\dante\Projetos\marketing-digital`. Ainda sem commits.
- `anotacoes.md` movido para cá. **O ID anotado nele (`marketing-digital-510723`) está
  errado**: o ID real é `portfolio-marketing-digital`.
- Google Cloud SDK 588.0.0 instalado via `winget install --id Google.CloudSDK -e`.
- `gcloud auth application-default login` concluído com `dante.cavalcante96@gmail.com`.
  Na primeira tentativa, o escopo `cloud-platform` ficou desmarcado e a credencial não foi
  salva, mesmo com o navegador mostrando "sucesso".
- `gcloud config set project` e `set-quota-project` apontam para
  `portfolio-marketing-digital`. Conferido.

### 09–11/10/2026 — decisão de pasta

- Discutido mover o projeto para o OneDrive (onde estão os outros projetos do Dante).
  **Decisão: fica em `C:\Users\dante\Projetos\marketing-digital`**, no SSD (C:). O HD (D:)
  fica para arquivos grandes e parados.
- A pasta `OneDrive\...\9. Meus Projetos\Marketing Digital` **não é o projeto**. Ela só
  tem um `anotacoes.md` criado pelo Dante e não deve receber código.
- O computador reiniciou: a credencial ADC sobreviveu (conferido em 11/10). Não precisa
  refazer o login após reinício.
- Ainda não foi decidido se este projeto **substitui** o `3.4.2.3 Marketing`
  (`Dashboard_Marketing_Dante`, dado sintético) ou entra como projeto novo no portfólio.

### 11/10/2026 — venv e repositório

- venv `.venv` criado com Python 3.14.7 (uv). Pacotes: google-cloud-bigquery 3.46.1,
  pandas 3.0.6, db-dtypes 1.7.2.
- Repositório criado vazio no GitHub: `DanteCavalcanteSantos/ga4-bigquery-marketing-pipeline`
  (público). Ainda sem remote local e sem commits.
- Decidido: `CLAUDE.md` **entra** no repositório. Licença MIT, `.gitignore` e README serão
  criados localmente e entram no primeiro commit.

- Teste de conexão (`scripts/test_connection.py`, dry run) OK: 0,32 MiB para um dia de
  `event_name`.
- Remote `origin` configurado.

- `.gitignore`, `LICENSE` (MIT), `README.md` e `docs/roadmap.md` criados. Primeiro commit
  e push para o GitHub.
- `docs/estudos/` (inclusive o `setup-bigquery.md`) fica fora do Git **por decisão do Dante**:
  é material de estudo pessoal.

- Material de estudo da Fase 2 criado: `docs/estudos/fase-2-entender-dados.md`.
- `CLAUDE.md` tem alterações **sem commit** desde o primeiro push.

**Próximo passo:** o Dante lê as seções 1 a 4 do material da Fase 2 e escreve ele mesmo o
`scripts/show_schema.py` (Passo 1 da seção 5). Depois: dry run do período inteiro.

### 14/10/2026 — Fase 2, exploração

- Exploração em notebook (`ipykernel` no venv). Pasta `notebooks/`: `show_schemas.ipynb` é
  **referência intocável** do schema (pedido do Dante); a exploração segue em
  `01_explore_ga4.ipynb`.
- Decidido: variáveis em inglês e comentários em português. Colunas do GA4 mantêm o nome
  original na staging; a tradução vai para o dicionário e para o Power BI.
- Schema lido com os subcampos dos RECORD. `list_rows` usado para ver linhas de graça.
- Contagem por `event_name`: 17 eventos, **53,4 MiB** para o período. Total lido na sessão:
  cerca de 70 MiB.
- Taxonomia de eventos esboçada (automáticos, visualização, clique e funil de compra). Vai
  para o dicionário.
- Limitação achada: `view_item_list` tem 71 eventos contra 31.007 `select_item`, então não
  dá para calcular o clique em listas.
- O VS Code não estava salvando o notebook: recomendado ativar o Auto Save.

**Próximo passo:** corrigir o filtro da query (está `'20200101'`, o certo é `'20201101'`).
Depois: mapear as chaves de `event_params` (Passo 4 da seção 5).

### 26/10/2026

- Material da biblioteca `google-cloud-bigquery` criado: seção 6 do
  `docs/estudos/fase-2-entender-dados.md`. O Dante preferiu seguir explorando em Python,
  aprendendo a biblioteca aos poucos.
- `gcloud auth login` rodado por hábito da Galeria. Não atrapalha, mas o Python usa a ADC.
- Filtro da query de `event_name` corrigido para `'20201101'`.
- `list_tables`: 92 tabelas, de `events_20201101` a `events_20210131` (date-sharded).
- Contagem das etiquetas de `event_params` com `UNNEST`: 34 etiquetas, **1,31 GiB** (a query
  mais cara até agora; não re-rodar à toa). Resultado na variável `df_params` do notebook.
- Uma ficha real vista com `list_rows` (grátis): um `page_view` com 12 etiquetas.
- Dúvidas do Dante esclarecidas: `event_params` é uma coluna, não o dataset; o GitHub guarda só
  o código (`.sqlx`), e as tabelas de staging e marts ficam no BigQuery; a estrutura do
  `dataform/definitions/` espelha os datasets.
- `docs/dicionario-dados.md` criado (rascunho): eventos agrupados, 16 etiquetas escolhidas
  (aprovadas pelo Dante), descartadas, impressão de banner (`view_promotion` e
  `select_promotion`, dados em `items`) e limitações.
- Impressão de anúncio não existe no GA4 (vem do Ads ou do DV360). O que existe é impressão de
  banner interno.

**Próximo passo:** conferir as etiquetas das linhas 24 a 29 do `df_params.to_string()` e
completar o dicionário. Depois: dry run das colunas da staging e o item de limitações.

### 28/10/2026 — Fase 2 concluída

- ADC continua válida; nenhuma autenticação necessária.
- Linhas 24 a 29 das etiquetas lidas: `shipping_tier` e `coupon` entram; `value`, `tax` e
  `transaction_id` têm tipo misto e são trocadas pelas colunas de `ecommerce`.
- Vocabulário fixo combinado (gaveta, caixa, etiqueta, tipo do valor) e registrado em
  *Como trabalhar comigo*. Material de estudo ajustado.
- `docs/camadas.md`: um evento real atravessando bronze → prata → ouro.
- Dry run do rascunho da `stg_events`: **1,68 GiB** por execução, conferido pelo Dante no
  notebook. Seção 7 do material de estudo explica a query linha a linha.
- Dicionário completo: colunas usadas, `items`, moeda (usar as colunas sem `_in_usd`) e
  limitações medidas (query de 315 MiB rodada pelo Claude): `<Other>` + `(data deleted)` em
  ~33% da origem, `(not set)` em 42% das cidades, `Web` em 58% do SO, autorreferência da loja.
- Pastas de camadas: só na Fase 4, dentro do projeto Dataform.
- Consumo do mês até aqui: cerca de 1,8 GiB.

- **Fase 3 concluída:** `docs/perguntas-negocio.md` com 7 perguntas (o Dante acrescentou o
  total de conversões) e os KPIs com fórmula. Escopo: **pós-clique**. CPC, CPM e CPV
  precisam de dado de mídia e ficam para um projeto futuro de benchmark.
- KPIs não aditivos (usuários, sessões distintas, taxa) definem o grão das marts; não dá para
  deixar tudo para o DAX.
- Limpeza, tipagem, nulos e outliers: na Fase 5 (perfil da `stg_events`, item novo no
  roadmap) e nas assertions da Fase 6.

- **Fase 4 (setup):** Dataform CLI 3.1.2 instalado (aviso `install-scripts` do npm 12 sobre
  `protobufjs`; reinstalar com `--allow-scripts=protobufjs` se o compile reclamar).
  `dataform init dataform portfolio-marketing-digital US`. `workflow_settings.yaml` com
  `defaultDataset: staging`, `defaultAssertionDataset: assertions` e `vars` (`source_project`,
  `source_dataset`, `start_date`, `end_date`).
- `init-creds` com ADC: o `projectId` saiu vazio (Enter sem digitar) e foi corrigido à mão no
  `.df-credentials.json`. O arquivo está no `dataform/.gitignore`.
- Passo a passo da Fase 4 em `docs/estudos/fase-4-dataform.md`.

### 20/11/2026 — retomada, fonte declarada

- Três semanas parado (desmotivação). Meta do Dante: terminar e publicar como portfólio.
- Extensão do VS Code **"Tools for Dataform"** (ashishalex) instalada. A extensão
  "Dataform" oficial está descontinuada.
- `definitions/sources/ga4_events.sqlx`: declaração da fonte lendo as `vars` no `config`
  (funciona, conferido no SQL compilado). Arquivo `.sqlx` vazio compila como "operation":
  armadilha vista hoje.
- `definitions/staging/test_source.sqlx`: view de teste (contagem por `event_name` no
  `end_date`). `compile` e `run --dry-run` OK. **`dataform run` ainda não rodado.**
- Fluxo de PR adotado (ver *Convenções*).

- PR #1 avaliada e mergeada pelo Dante. Dúvida dele sobre o `.df-credentials.json`: com ADC
  não tem segredo; validar só `projectId`, `location` e que não está versionado.
- `gcloud auth application-default login` refeito; quota project continua certo.
- Armadilha: o Dante colou no `.sqlx` o `CREATE OR REPLACE VIEW` que era só explicação.
  Regra fixada: no `.sqlx` vai só `config` + `SELECT`; o `CREATE` é gerado pelo Dataform.
- **Primeiro `dataform run`:** dataset `staging` e view `test_source` criados (expira em
  19/01/2027). Consultada no console: 16 eventos em 31/01/2021, `page_view` = 9.498.
- **Fase 4 concluída.**

- Mesmo dia, depois das 19h: o Dante pediu para o Claude construir o SQL (Fases 5 e 6) e ficar
  com o Power BI. Registrado em *Convenções*.
- **Fase 5:** `stg_events` (38 colunas, 1,93 GiB) e `stg_items` (19 colunas, 0,84 GiB; sem
  `ga_session_id` para não ler `event_params`). Sem partição: no sandbox, partição com mais de
  60 dias expira e apagaria os dados de 2020/2021. `test_source` apagada (arquivo e view).
- **Fase 6:** `fct_purchases`, `fct_sessions`, `mart_product_daily`, `mart_cohort_weekly` no
  dataset `marts`, com 8 assertions (todas passam). Canal em `includes/channels.js`.
  `mart_channel_daily` e `mart_funnel_daily` dispensadas (a `fct_sessions` cobre).
- Números: 360.129 sessões, 270.154 usuários, 5.372 compras, US$ 340.647, conversão 1,35%.
- Execução completa: ~4,3 GiB. Armazenamento: ~2,2 GiB. Tabelas expiram em ~19/01/2027.
- Mapa das tabelas em `docs/camadas.md`; limitações novas no dicionário.
- Review antes da PR achou e corrigiu: `session_date` em UTC (trocado por `event_date`, o fuso
  da propriedade) e compras duplicadas inflando a `mart_product_daily` em ~7%. Agora a receita
  por produto (US$ 340.601) bate com a das compras (US$ 340.647).
- **PR #3 mergeada pelo Dante** (sem comentários). `main` sincronizada; branch apagada.
  **Fases 5 e 6 concluídas.**
- Se as tabelas expirarem (~19/01/2027): `dataform run dataform` recria tudo (~4,3 GiB).
- Dúvida do Dante: como fazer o `SELECT * LIMIT 10` do trabalho sem gastar. Explicado que
  **`LIMIT` não reduz custo no BigQuery** (a cobrança é por coluna lida). Alternativas grátis:
  aba **Visualização** (Preview) do console e `client.list_rows("marts.fct_sessions",
  max_results=10).to_dataframe()` no notebook. Tamanhos (metadados, grátis): `stg_events`
  1,2 GiB, `stg_items` 865 MiB, `fct_sessions` 87 MiB, `mart_product_daily` 5 MiB,
  `fct_purchases` 0,9 MiB, `mart_cohort_weekly` ~0. Nas marts, `SELECT *` custa quase nada.
- Pendente: o Dante abrir a Visualização das 4 marts (começando pela `fct_sessions`, lendo
  junto com `docs/camadas.md`) para entender a estrutura antes do Power BI.

**Próximo passo:** Fase 7, Power BI (com o Dante). Conectar às 4 marts do dataset `marts`
em modo Import (conector Google BigQuery, projeto `portfolio-marketing-digital`);
relacionar `fct_purchases.session_key` → `fct_sessions.session_key`; criar tabela
calendário ligada a `session_date`; medidas DAX dos KPIs de `docs/perguntas-negocio.md`.

### 22/11/2026 — Fase 7 começa: primeira tabela no Power BI

- PR #4 (registro do dia 20) aberta e mergeada pelo Dante.
- Explicada a `fct_sessions` em 5 blocos (quem/quando, origem, dispositivo, comportamento e
  funil, receita) e o papel dos datasets: `staging` (prata), `marts` (ouro, a única que o Power
  BI lê) e `assertions` (views de teste; vazio = passou).
- Plugins: o Dante conectou o **conector Google Cloud BigQuery** no Claude (ainda não carregou
  na sessão do VS Code). Regra: o Claude usa só as ferramentas de leitura, estima o custo antes
  e só lê a `marts`. DAX Studio e Tabular Editor 2 são programas do Windows (não plugins do
  Claude), para quando chegarem as medidas DAX.
- Review da primeira query do Dante: `has_add_cart` não existe (`has_add_to_cart`);
  `DISTINCT` desnecessário (tabela já é única por sessão, garantido pelo teste); `DISTINCT` +
  `ORDER BY` em coluna renomeada dá erro; faltava `session_key` (ponte com a
  `fct_purchases`), as 4 etapas do funil, `is_new_user` e `country`; `tempo_de_pagina` era nome
  enganoso (é o tempo engajado da sessão).
- Campanhas: **fora do dashboard.** Campanha real (Data Share Promo, NewYear, Holiday,
  BlackFriday) é ~1.500 sessões (0,4%) e ~US$ 1,7 mil; o resto é `(organic)`, `(referral)`,
  `(direct)`, `(not set)`, `<Other>` e `(data deleted)`. Citar como limitação no README.
- Acrescentadas `origem` e `midia` para abrir o canal no detalhe (mostrar a autorreferência da
  loja dentro de "Referência").
- Conector do Power BI: Projeto de Cobrança e ID do Projeto = `portfolio-marketing-digital`;
  API de Armazenamento vazia (se der erro de Storage API, usar `false`). Usada a **Instrução
  SQL** (versionada em `Dashboards/queries/fct_sessions.sql`); os apelidos em português vão
  para o Dataform depois, e o Power BI passa a só importar.
- A prévia do conector mostrou só `(data deleted)` em `origem`/`midia`: é amostra das primeiras
  linhas, não falta de dado (na tabela: organic 103 mil, referral 84 mil etc.). ~7% das sessões
  têm `pageviews = 0` (só outros eventos): comportamento do GA4, não erro.
- Arquivo salvo em `Dashboards/Dashboard_Marketing_Digital.pbix` (pasta escolhida pelo Dante;
  o `.pbip` foi sugerido, mas ficou `.pbix`). **Com 20 KB, o arquivo parece não ter os dados
  carregados:** conferir se o "Carregar" terminou antes de salvar.

**Próximo passo:** abrir o `.pbix`, confirmar que a `fct_sessions` carregou e validar os
totais (360.129 sessões, 270.154 usuários, conversão 1,35%) e a contagem por `midia`. Depois:
importar `fct_purchases`, `mart_product_daily` e `mart_cohort_weekly`, relação por
`session_key` e tabela calendário.

### 04/12/2026 — Fase 7, importação das marts

- O `.pbix` passou de 20 KB para 777 KB (salvo em 03/12): a `fct_sessions` carregou. **Os totais
  (360.129 sessões, 270.154 usuários) ainda não foram conferidos.**
- Segundo o Dante, `fct_purchases` e `mart_product_daily` já foram importadas.
  **Falta importar a `mart_cohort_weekly`.**
- O Dante ainda **não estudou** `fct_purchases`, `mart_product_daily` e `mart_cohort_weekly`.
- Conceitos corrigidos: coorte **não** é Pareto/80-20. Coorte é o grupo que chegou na mesma
  semana; o que se mede nele é a retenção. A concentração de receita (Pareto) é outra análise,
  que pode sair da `fct_purchases` mais tarde. Lead é um estágio do funil (interessado que deixou
  contato) e não existe neste e-commerce.
- Reforçado: `LIMIT` não reduz custo; usar a aba **Visualização** do console (grátis).
- Branch atual: `feat/powerbi-inicio` (commit `6555e09`, `.pbix` modificado sem commit).

**Próximo passo:** importar a `mart_cohort_weekly`; abrir a Visualização dela e dizer a
`retention_rate` da semana 1 de uma turma. Depois: conferir os totais da `fct_sessions`, estudar
`fct_purchases` e `mart_product_daily`, relação por `session_key` e tabela calendário.

### 05/12/2026 — como inspecionar as marts

- Sem avanço no Power BI. Não confirmado se a `mart_cohort_weekly` já foi importada.
- Explicado: não existe `SELECT * FROM all` (uma query por tabela). Nas marts, `SELECT *` custa
  pouco (`fct_sessions` ~87 MiB; as outras, até 5 MiB). Opções grátis: **Exibição de dados** do
  Power BI (tabelas já importadas), abas **Visualização**, **Esquema** e **Detalhes** do console e
  o aviso de bytes do editor (dry run automático) antes de executar.
- Colunas da `fct_sessions`: a mart tem 24 e a query do Power BI importa 19. Ficaram de fora
  `ga_session_id`, `session_number`, `session_start`, `session_campaign` e `landing_page`.
  Princípio: a mart pode ter mais do que o dashboard usa; o corte é na importação. Candidata a
  sair da própria mart: `ga_session_id` (redundante com a `session_key`). **Não alterado.**

**Próximo passo:** perguntar se a `mart_cohort_weekly` foi importada. Depois: olhar a
`fct_purchases` na Exibição de dados e tirar as dúvidas de colunas; conferir os totais da
`fct_sessions`; relação por `session_key` e tabela calendário.

### 06/12/2026 — retomada adiada

- O Dante voltou com a meta de terminar o projeto. Confirmado: a `mart_cohort_weekly` **ainda
  não foi importada**. Sem avanço técnico; continuidade combinada para o dia seguinte.
- Sugestão para destravar: em sessão curta, fazer só a importação (~5 min) e salvar o `.pbix`.

**Próximo passo:** importar a `mart_cohort_weekly` (conector Google BigQuery, dataset `marts`)
e salvar o `.pbix`. Depois: conferir as 4 tabelas na Exibição de dados, os totais da
`fct_sessions` (360.129 sessões, 270.154 usuários), a relação por `session_key` e a tabela
calendário.

### 08/12/2026 — Claude conectado ao Power BI Desktop; 4 marts no modelo

- O Claude conecta no Power BI Desktop aberto via porta local do `msmdsrv` (lida em
  `%LOCALAPPDATA%\Microsoft\Power BI Desktop\AnalysisServicesWorkspaces\...\Data\msmdsrv.port.txt`;
  muda a cada abertura) com a `AdomdClient` 15.0 do GAC. DMV para ler, TMSL para escrever.
- Conferido no modelo: `fct_sessions` 360.129 linhas, 270.154 usuários, 4.848 sessões com
  compra (1,35%); `fct_purchases` 5.372 linhas, US$ 340.647; `mart_product_daily` 51.116 linhas.
- Com aval do Dante, o Claude importou a `mart_cohort_weekly` via TMSL (`create` + `refresh`),
  mesma fonte M das outras: 104 linhas, 14 turmas, nenhuma com ativos > turma. Turma de
  26/10/2020: 1.974 usuários, semana 1 = 6,2%. **Caminho sem suporte oficial da Microsoft**;
  backup (anterior à importação) em `Dashboards/backup/`, pasta fora do Git.
- Primeira e última turma são semanas parciais (dados começam em 01/11/2020, um domingo).
- Relações: só as automáticas de "Data/hora automática". **Falta `session_key`** entre
  `fct_purchases` e `fct_sessions`.
- Combinado: métricas e visuais ficam para a próxima sessão.

- `.pbix` salvo pelo Dante com as 4 tabelas. `docs/tabelas-e-metricas.md` atualizado com os
  números reais do modelo: funil (77.020 → 15.188 → 11.106 → 4.848 sessões), retenção da semana 1
  caindo de ~5% (nov) para ~2,4% (fim de dez), `shipping_value` vazia, `payment_type` sem uso,
  cupom em 52% das compras. Resolvido: 1,35% = sessões com compra ÷ sessões; 1,49% = pedidos ÷
  sessões.
- **A conferir:** `item_views` (2,7 mi) e `add_to_carts` (667 mil) da `mart_product_daily` são
  muito maiores que as sessões com essas etapas; contam itens dentro dos eventos.
- Commit e push na `feat/powerbi-inicio` com aval do Dante; PR aberta.

- PR #5 atualizada (já existia para a branch): título e descrição cobrindo 22/11 a 08/12.
- Explicado: design system pequeno (cores, tipografia, cartão de KPI, grade) no Figma + **arquivo
  de tema `.json`** no Power BI (versionável, vai para `templates/powerbi/`). Figma também serve
  para o fundo das páginas. Fica para depois das medidas.
- **Relação criada pelo Dante:** `fct_purchases.session_key` (*) → `fct_sessions.session_key` (1).
  Primeira tentativa deu erro por estar em 1:1 (sessão com 2 pedidos é normal). **O filtro ficou em
  "Ambos": falta trocar para "Única"** (não conferido de novo). `.pbix` com a relação salvo às
  20:47, commitado e enviado na PR #5.
- Uma consulta DAX de teste (receita por canal via relação) travou e foi cancelada; refazer.
- Explicado: `marts` = ouro (nomenclatura Dataform/dbt; medallion só no README) e por que o
  Power BI lê a ouro (custo, grão pronto, lógica num lugar só).

**Próximo passo:** trocar o filtro da relação para "Única" e salvar; o Claude confere e refaz o
teste de receita por canal. Depois: tabela calendário `dCalendario` ligada a `fct_sessions[data]`,
`fct_purchases[purchase_date]` e `mart_product_daily[event_date]` (a coorte fica solta), desligar
a Data/hora automática, e as medidas DAX (o Dante escreve, o Claude confere rodando no modelo).
PR #5 aguarda merge.

### 10/12/2026 — PR #5 mergeada; calendário e medidas

- PR #5 mergeada pelo Claude a pedido do Dante. Branch nova: `feat/powerbi-modelo`.
- O `.pbix` deu erro ao abrir depois da atualização do Windows; na segunda tentativa abriu.
- Nova divisão: o Claude faz o modelo (calendário, medidas, tema); o Dante faz os visuais, em
  tarefas curtas. O Dante vai pedir coisas durante o expediente, de outro computador.
- Backup: `Dashboards/backup/Dashboard_Marketing_Digital_backup_20261210.pbix`.
- `dCalendario` criada via TMSL (tabela calculada, de MIN a MAX de `fct_sessions[data]`: 92 dias).
- Relações via TMSL/XMLA **falharam** (TMSL não tem objeto relationship). A biblioteca TOM foi
  baixada do NuGet (assinada pela Microsoft, na scratchpad), mas **carregá-la foi bloqueado pelo
  classificador de permissões**. Relações ficaram com o Dante, pela tela.
- **Achado grave:** a `fct_sessions` está em **DirectQuery** (as outras em Import). Cada visual
  consulta o BigQuery; explica o `.pbix` de 20 KB em 22/11 e as consultas que travaram. Precisa
  virar Import. Os testes de medidas de hoje rodaram ~26 consultas no BigQuery por causa disso.
- `Dashboards/medidas.dax`: 26 medidas testadas no modelo (DEFINE MEASURE, sem gravar).
  Correção: **abandono de carrinho = 81,2%** (sessões com carrinho que não compraram na mesma
  sessão), não 68%. Retenção semana 1 (todas as turmas) = 3,8%.

- `.pbix` salvo pelo Dante às 18:44 (com a `dCalendario`) e commitado na `feat/powerbi-modelo`. O Dante vai
  usar o fim de semana (12–13/12) para avançar.

**Próximo passo:** o Dante muda a `fct_sessions` para Importar, faz as relações (tabela na
conversa de 10/12) e marca a `dCalendario` como tabela de datas. Depois: tabela `_Medidas` e
colar as medidas do bloco 1.

### 19/12/2026 — fct_sessions em Import; dashboard no Claude Data

- O Dante trocou a `fct_sessions` de DirectQuery para **Importar** e salvou (17:39). Conferido pela
  conexão: as 4 marts em Import, 360.129 sessões, 270.154 usuários; `.pbix` foi de 0,8 MB para 17 MB.
- O computador desligou sozinho depois do save; nada perdido.
- **Novo jeito de trabalhar (pedido do Dante, "vamos seguir sempre assim"):** em paralelo ao Power BI,
  o Claude monta a mesma análise no **Claude Data** (antigo Claude Dashboards, lançado em 10/11/2026).
  Dashboard: https://claude.ai/artifact/91sbAoniVFEi7p8yyzhmGM (privado). 4 consultas ao vivo no
  conector BigQuery, só nas `marts` (~30 MB por carga completa; cache de uma semana): KPIs, série
  diária, canais e funil.
- Achado: a partir de 26/01/2021, **232 dos 282 pedidos vêm sem receita** na amostra. A queda da receita
  no fim de janeiro é do dado. Vale para o Power BI e o README.
- Se as tabelas do sandbox expirarem (~19/01/2027), o dashboard do Claude Data fica sem números até
  `dataform run`.

- Relações feitas pelo Dante e conferidas (3, todas *:1 e filtro Única; teste por mês bate: 360.129
  sessões, US$ 340.647). Depois, colunas da `fct_sessions` renomeadas para os nomes da mart (inglês),
  porque o portfólio mira clientes internacionais. Na troca, a relação `session_date` → `dCalendario`
  sumiu; o Dante diz que corrigiu, junto com `Sessions` (estava contando `fct_purchases`) e `Revenue`
  (estava na `fct_sessions`; o certo é `fct_purchases[revenue]`). **Não conferido:** o Power BI já estava
  fechado; `.pbix` salvo às 22:41.
- Medidas do bloco 1 em inglês (`Sessions`, `Users`, `Orders`, `Revenue`) na pasta de exibição `1. Base`.
  `Dashboards/medidas.dax` reescrito com medidas e colunas em inglês e pastas sugeridas por bloco.
- **Decisão:** construir **página por página** (medidas da página e depois os visuais), seguindo o layout
  do dashboard do Claude Data.
- Dashboard do Claude Data ganhou botão **PT/EN**. O Dante o deixou **público**: quem é de fora da
  organização vê a página, mas não os números ao vivo (oferecido salvar uma cópia fixa para o portfólio).
- O erro "Incorrect syntax near '`'" nos `.sql` é da extensão de SQL Server (T-SQL), não da query.
- Pendente no pipeline (oferecido, não feito): traduzir os valores de canal para inglês em
  `includes/channels.js` (~4,3 GiB para recriar).
- Meta do Dante: terminar este projeto para começar o site pessoal.

**Próximo passo:** o Claude confere o modelo (relação `session_date`, `Sessions`, `Revenue`, `dCalendario`
marcada como tabela de datas). Depois o Dante cria `Purchase Sessions`, `Conversion Rate` e
`Average Order Value` (pasta `2. Rates`) e monta a página 1: 6 cartões, 2 linhas por dia, barras por canal.

### 20/12/2026 — página 1 no Power BI; filtro de data nos dois dashboards

- ADC válida; `gcloud auth login` não é necessário para o projeto.
- Modelo conferido pela conexão: relação `fct_sessions[session_date]` → `dCalendario[Data]` refeita pelo Dante,
  `dCalendario` marcada como tabela de datas (o comando também está no menu da Exibição de modelo), filtro por
  mês bate (nov 108.401 · dez 133.351 · jan 118.377 sessões).
- Medidas criadas e conferidas: `2. Rates` (Purchase Sessions 4.848, Conversion Rate 1,35%, AOV 63,41) e
  `3. Funnel` (77.020 → 15.188 → 11.106 → 4.848). Funil = visual **Funil** com as 4 medidas em Valores e
  categoria vazia (não é barra empilhada).
- Card de atualização: consulta nula `Last Refresh` (`DateTime.LocalNow()`, roda junto com o Atualizar) + medida
  `Last Refresh Text`. `NOW()` em medida mostraria a hora atual, não a da carga.
- Página 1 com tamanho personalizado **1280 × 1800** e rolagem (decisão do Dante: como em agência, uma página
  longa em vez de dividir). Filtros: só o de data, para não poluir.
- Formatação de números fica para o fim (decisão do Dante: primeiro valores e gráficos).
- Claude Data ganhou **filtro de período** (De/Até + "Período inteiro"); as 4 consultas recebem `{{start}}` e
  `{{end}}` com regra de data. A receita por dia passou a contar pela data da sessão, como no Power BI.
- Material de estudo `docs/estudos/fase-7-medidas.md` (todas as medidas, funil, card de atualização), escrito
  pensando em TDAH (regra registrada em *Como trabalhar comigo*).
- Lista de insights possíveis para as próximas páginas entregue ao Dante (dispositivo, país, novo × recorrente,
  funil por canal, produtos e Pareto, cupom, coorte, dia da semana).

- Estrutura de páginas aprovada pelo Dante: 1 Overview · 2 Audiência (dispositivo, novo × recorrente, dia da
  semana, país, engajamento × compra) · 3 Funil e canais (funil por canal, cupom) · 4 Produtos (top 10, Pareto,
  vitrine que não vende, categorias) · 5 Retenção (coorte em mapa de calor). `item_views` só para comparar produtos;
  `engagement_time_sec` precisa entrar na query da `fct_sessions`.
- PR #6 aberta (`feat/powerbi-pagina-1`), aguarda merge do Dante.

**Próximo passo:** o Dante termina a página 1 (gráficos, título, filtro de data, card de atualização). Depois:
página 2 (Audiência), com as medidas montadas pelo Claude e a mesma página no Claude Data. Formatação e design
system compartilhado no fim.

### 22/12/2026 — página Audience pronta no Power BI e no Claude Data

- Títulos, formatação e design ficam **todos para o fim** (decisão do Dante). Depois: revisão e publicação.
- Página **Audience** (1280 × 1100) concluída e conferida pelo arquivo salvo: dispositivo (barras, `Sessions`), novo ×
  recorrente (rosca), dia da semana e tempo engajado (**colunas + linha**: `Sessions` e `Conversion Rate`), país (**mapa
  preenchido** com gradiente por `Conversion Rate`; o Azure Maps não está disponível) e card de atualização. Tooltips com
  a medida `Revenue`, não a soma da coluna.
- Colunas calculadas na `fct_sessions`: `Engagement Band` (6 faixas) e `Engagement Band Order` (a primeira tentativa
  virou medida por engano). Classificar por coluna: `Engagement Band`, `Dia Semana` (semana começa na segunda) e `Mes`.
- Medidas novas em `2. Rates`: `New User Sessions %` (72,5%) e `Engagement Rate` (88,9%).
- Achados: sessões de 10+ min = 2,6% do total, 28% de conversão e 65% da receita; recorrentes convertem 3,1% contra
  0,68% dos novos; sexta converte mais, domingo menos.
- Claude Data (v6): seção "2 · Audiência" com dataset `audience` (~24 MB por carga), rosca e combos iguais ao Power BI.
  **Pendente:** começar a semana na segunda (no Power BI é seg = 1) e conferir a página aberta.
- Explicado: receita existe em 3 tabelas, mas é o mesmo dinheiro em grãos diferentes; "planejado" e "faturado" não vêm
  do GA4 (meta ilustrativa fica como opção). Dashboard em HTML = o Claude escrevendo HTML/CSS/JS, sem API especial.
- Filtros da Audience: data sincronizada com o Overview; país pelo clique no mapa (filtro cruzado), sem segmentação.

**Próximo passo:** página 3 **Funnel & Channels**. Criar as medidas `3. Funnel\Rates` (View to Cart 19,7%, Cart to
Checkout 73,1%, Checkout to Purchase 43,7%, Cart Abandonment 81,2%) e em `2. Rates` (`Orders with Coupon %` 52,1%,
`Revenue per Session` 0,95). Visuais: 3 cartões, **matriz** canal × etapas do funil, ticket médio com × sem cupom.

### 23/12/2026 — página Funnel no Power BI e no Claude Data; canais em inglês no pipeline

- O `docs/dashboard.md` "sumiu" porque a `main` local ficou parada numa versão antiga (o pull de 22/12 falhou com o
  Power BI aberto). Resolvido: `.pbix` de 22/12 22:28 guardado em `Dashboards/backup/`, `main` sincronizada e branch
  `feat/powerbi-funil` criada a partir dela.
- 8 medidas da página 3 testadas no modelo e entregues em `Dashboards/tmdl/pagina3_funnel_medidas.tmdl` (colar na
  **Exibição TMDL** cria todas, com pasta e formato). Valores: View→Cart 19,7%, Cart→Checkout 73,1%, Checkout→Purchase
  43,7%, abandono 81,2%, pedidos com cupom 52,1%, receita por sessão 0,95, AOV com cupom 63,04 × sem 63,81 (o cupom não
  muda o ticket).
- Prompt em markdown da página 3 entregue ao Dante (para usar em outro chat).
- Página **Funnel** no Power BI: 3 cartões, matriz canal × etapas e 2 gráficos de colunas (`.pbix` salvo às 16:40).
  **Pendente:** formatação condicional (gradiente) nas 4 taxas da matriz e `Conversion Rate` em % (aparece 0,01).
- Claude Data v8: seção "3 · Funil e canais" com dataset `funnel_channels` (~22 MB por carga): cartões, matriz com cor
  por coluna (canais com menos de 1.000 sessões sem cor), ticket com × sem cupom e passagem entre etapas.
- **Canais em inglês na fonte** (decisão do Dante: nada de ajuste no Power Query): `includes/channels.js` virou uma lista
  `[medium, inglês, português]`; a `fct_sessions` ganhou `channel_pt` para o futuro Power BI em português. `dataform run`
  completo (~4,3 GiB), todas as assertions passaram; as tabelas foram recriadas (expiração do sandbox ~21/02/2027, não
  conferida). O Dante atualizou o Power BI e os nomes já aparecem em inglês. O Claude Data traduz para PT só na exibição.
- Achados da matriz: Referral converte 2,97% e passa 56,6% do checkout para compra; Direct perde no fim (27,3%);
  Unattributed é fraco em todas as etapas.

**Próximo passo:** terminar a matriz (gradiente nas 4 taxas e `Conversion Rate` em %). Depois: página 4 **Products**
(top 10, Pareto, vitrine que não vende, categorias) e revisar Pareto e árvore de decisão com o Dante. Pendente no
Claude Data: semana começando na segunda, igual ao Power BI.

### 24/12/2026 — página Products completa nos dois dashboards; categoria principal no pipeline; Retention começa

- Matriz da página 3 concluída (gradiente nas 4 taxas, `Conversion Rate` em %). O E-mail (197 sessões) acende forte: nota para o
  acabamento.
- Página **Products**: 8 medidas aplicadas pela Exibição TMDL (`Dashboards/tmdl/pagina4_products_medidas.tmdl`, pasta `4. Products`):
  396 produtos vendidos, 21.428 unidades, **123 produtos (31%) fazem 80% da receita**. Visuais: 4 cartões, tabela top 10 (N superior),
  Pareto (colunas + linha, eixo X oculto, eixo secundário 0–1), dispersão `Item Views` × `Units Sold`, treemap por categoria.
- Achado: 421 dos 430 produtos vinham com várias `item_category` (a categoria depende da vitrine), o que duplicava linhas na tabela.
  **Pipeline:** `includes/categories.js` + `item_main_category` na `mart_product_daily` (a categoria mais frequente do produto; vitrines
  como Sale e Shop by Brand não contam). `dataform run --actions mart_product_daily --include-dependents`: 468 MiB, assertions OK.
  Apparel 50,7%; "Other" 17,4% (produtos só vistos em vitrines; nota de limitação).
- Claude Data v9: seção "4 · Produtos" (dataset `products`, ~3 MB por carga) e a semana da Audiência começando na segunda.
  **Não vista aberta no navegador.**
- Página **Retention** começou: 5 medidas em `Dashboards/tmdl/pagina5_retention_medidas.tmdl` (Week 1 = 3,8%, Week 4 = 0,9%,
  261.148 usuários, 14 turmas) e os visuais rascunhados. **Pendente:** trocar a Hierarquia de Datas por `cohort_week` na matriz e nas
  colunas (estão mostrando Ano) e o gradiente da matriz.
- Decisão em aberto: relacionar `mart_cohort_weekly[cohort_week]` com a `dCalendario` (o filtro de data passaria a escolher as turmas
  pela semana de chegada; a turma de 26/10 fica fora do calendário) ou deixar a página sem filtro de data.
- Estudos novos em `docs/estudos/`: `arvore-de-decisao.md`, `montar-visual.md` (número = medida, "por" = coluna) e `ideias-depois.md`.
  Novas regras: explicar com técnica para TDAH também no chat; feedback de desempenho ao fim de tarefa importante; ideias novas vão
  para a lista e são revisadas no fim do dia.
- Design system: o Dante vai escolher um; depois, Figma (fundo) + tema `.json` no Power BI e a mesma paleta no Claude Data.

**Próximo passo:** terminar a Retention (hierarquia → `cohort_week`, gradiente, decidir o filtro de data) e montá-la no Claude Data.
Depois: acabamento (design system, formatação, títulos, notas de limitação, aba "Products " com espaço no fim), README e publicação.
Pendente de explicar: o processo do Git (modified, untracked, staged, commit, branch, PR e conflito).

### 28/12/2026 — Retention concluída; design system escolhido; Claude Data v10

- **Retention** terminada pelo Dante com outro modelo e conferida no layout salvo: 4 cartões, matriz `cohort_week` ×
  `weeks_since_first_visit` com gradiente (sem hierarquia de datas), curva com semanas ≥ 1, colunas da semana 1.
- Padronização das páginas **pendente** (lista entregue): nomes das abas ("Funnel & Channels", "Products" sem espaço no fim),
  segmentação de data faltando em Audience e Products e em posições diferentes, título só no Overview, matriz da Retention
  fora da grade (x=116; padrão x=24, largura 1232), Last Refresh em x=0 (padrão x=24). O Dante está deixando títulos e rótulos
  em negrito (formatação manual no visual vence o tema).
- **Design system:** kits baixados em `Dashboards/design/` (Glass Green e Aurora Garden, fora do Git pelo `.gitignore`).
  Escolhida a **mistura**: base Glass Green (marinho + verde-água) com destaques do Aurora. Criados
  `Dashboards/design/tokens.json` e `Dashboards/design/theme-marketing-dark.json` (tema do Power BI, ainda não aplicado).
  Paleta categórica validada para daltonismo no fundo escuro: `#0FA89A, #CA8A04, #7C83F5, #E0559B, #0E9BD8`. Power BI usa
  Segoe UI (não tem Inter); Inter só no Figma e no Claude Data.
- Recomendado: título da página e cabeçalho no fundo do Figma; título de cada gráfico no Power BI.
- **Claude Data v10:** fundo marinho com brilho, cartões de vidro, Inter, paleta nova, treemap em um tom só. **Não vista aberta
  no navegador.** Falta a seção "5 · Retenção".
- **Figma conectado** (plano Starter, licença Full): escrita liberada, leitura com limite baixo por mês. Conferir por print.
- A anotar na revisão: os combos (colunas + linha) usam dois eixos.
- Nada commitado hoje: commit único no fim (combinado com o Dante). A branch local `feat/powerbi-produtos` já foi mergeada;
  criar branch nova a partir da `main` atualizada, com o Power BI fechado.

**Próximo passo:** o Dante fecha a padronização e salva; o Claude confere posições e valores. Depois: fundos no Figma
(1280 × altura de cada página, EN e PT), aplicar o tema, Retention no Claude Data e o commit único com PR.

### 29/12/2026 — Claude Data v11 com os elementos do design system

- **Claude Data v11:** luzes de fundo animadas, ícone com brilho, etiquetas (stack e "Ao vivo"), **menu fixo** de vidro que marca a
  seção visível, bloco **"Sobre os dados"** (fonte, 92 dias, caminho do dado, limites da amostra), cartões que sobem com brilho no
  hover, frase-resumo como faixa de destaque, reflexo nos botões e **entrada bloco a bloco** (cartões em sequência). Respeita
  "reduzir movimento". Fora de propósito: cursor em cobra e inclinação 3D. **Não vista aberta no navegador.**
- Decisões do Dante: títulos das páginas **no Figma**, usando o máximo do design system; nova aba de **menu + informações dos
  dados** no Power BI (o texto do bloco "Sobre os dados" serve para ela). Plugin do Figma confirmado no Claude Desktop.
- O Dante está ajustando no Power BI: filtros de data, títulos dos gráficos e grade x = 24. Lembretes dados: renomear abas,
  sincronizar segmentações, Retention e Last Refresh em x = 24, deixar ~140 px livres no topo para o título do Figma, navegador de
  página no menu.

**Próximo passo:** conferir o `.pbix` salvo depois dos ajustes; depois fundos/títulos no Figma, tema e Retention no Claude Data.

### 30/12/2026 — títulos no Power BI; design system e fundos no Figma

- `.pbix` salvo às 15:38 com títulos nos visuais e filtro de data em Overview, Audience, Funnel e Products (Retention sem filtro,
  de propósito). Revisão entregue: abas ainda "Funnel & Channel" e "Products " (espaço), 4 gráficos do Overview sem título, cartões
  fora da grade (AOV do Overview, Audience, Funnel e o 4º da Products), donut em x=640, matriz da Retention em x=116, Last Refresh em
  x=0, títulos a corrigir ("Cohor", "por", "By" maiúsculo, Revenue em título de gráfico que só tem Revenue no tooltip).
- Prazo do sandbox conferido nos metadados: tabelas expiram em **21/02/2027** (`mart_product_daily` em 22/02). Guardado na memória e
  no CLAUDE.md global (lembrete a partir de ~10/02/2027, também em outros repositórios).
- **Figma:** arquivo "Marketing Digital — Design System" (https://www.figma.com/design/CGO8jAgsWoxja79Gi515NI), na conta do Dante.
  Página *Design System*: coleção `Tokens` (27 variáveis: cores, espaços, raios), 9 estilos de texto (Inter), 2 de efeito,
  componentes `Surface` (KPI/Chart/Filter), `Pill` e `Page Header`. Página *Backgrounds*: 6 fundos EN (Home 1280×792, Overview 1200,
  Audience 1300, Funnel 1100, Products 1200, Retention 1300) com faixa de título, luzes e caixas de vidro nas posições-padrão
  (cartões em x = 24 + 178·n; gráficos 608/1232 de largura; filtro de data em (1002, 128); Overview com faixa de 140 px, filtro em
  (1002, 156), cartões em y = 236). Exportação PNG 2x já configurada em cada frame. Versão PT ainda não feita.

**Próximo passo:** o Dante corrige a lista da revisão, exporta os PNG, põe cada um como fundo da página (Tela de fundo, Ajustar,
transparência 0%) e deixa os visuais com fundo transparente. Depois: aba Home no Power BI, tema `.json`, fundos PT e Retention no
Claude Data.

- Mesmo dia, à noite: prompt entregue para outro modelo aplicar no Power BI os ajustes de grade/títulos, o tema, os fundos do Figma e a
  aba Home. O outro modelo aplicou o design (`.pbix` salvo às 18:35), mas **o resultado não ficou como o Dante imaginava**. Não conferido
  pelo Claude. Combinado: corrigir juntos no dia seguinte.

**Próximo passo (31/12):** o Dante mostra (print ou descrição) o que não gostou; o Claude confere o `.pbix` de 18:35 (posições, tema,
fundos, aba Home) e corrige com ele. Depois: fundos PT no Figma, Retention no Claude Data e o commit único com PR.

### 31/12/2026 — revisão do design; paleta mais clara; fundos em português

- Revisão do `.pbix` (salvo 31/12 15:56): o outro modelo **não aplicou os fundos do Figma** (os PNG nem foram exportados); aplicou só o
  tema escuro, com fundo sólido em cada visual. Por isso a página ficou muito escura e só o Overview tem título (a caixa de texto antiga).
  Abas renomeadas, aba Home com navegador e grade quase toda certa. Sobra: cartão AOV do Overview em (737,237) → (736,236), rosca em
  y = 237 → 236, título do mapa → "Conversion Rate by Country", e apagar a caixa de título do Overview quando o fundo entrar.
- **Paleta clareada** (pedido do Dante; as cores dos gráficos ele vai trocar): fundo `#182B42`, caixas `#233A57`, borda `#36507A`, texto
  secundário `#A9B8CC`. Atualizada nas variáveis do Figma (as caixas acompanham), no degradê dos 6 fundos, no `tokens.json` e no tema
  `theme-marketing-dark.json`, que agora deixa os visuais **sem fundo e sem borda** (a caixa vem do PNG).
- **Fundos em português** no Figma: 6 frames `BG PT / …` (Início, Visão geral, Audiência, Funil e canais, Produtos, Retenção), na linha de
  baixo da página Backgrounds, com todos os textos traduzidos e a mesma exportação PNG 2x. Para o Power BI em português.

- PNG exportados pelo Dante: `Dashboards/design/BG/` (6 EN) e `Dashboards/design/BG PT/` (6 PT). Ele vai pôr o fundo página por página.
- **Botão de voltar ao início** (faltava; só a Home tinha menu): pílula "← HOME" / "← INÍCIO" desenhada em (1176, 24), 80 × 27, nos 10
  fundos que não são Home. No Power BI: botão **Em branco** em (1168, 20), 96 × 36, sem preenchimento e sem borda, Ação = Navegação de
  página → Home; copiar para as outras páginas. **Os 10 PNG precisam ser exportados de novo** (por cima).

**Próximo passo:** o Dante exporta os 12 frames (EN e PT) para `Dashboards\design\backgrounds\`, reimporta o tema e põe cada PNG como
fundo da página. Depois: as 3 correções da revisão, o Power BI em português (cópia do `.pbix`) e o commit único.

### (antigo) Próximo passo de 08–11/10: criar o venv e instalar os pacotes. O Dante ainda não rodou nenhum
destes comandos:

```powershell
cd C:\Users\dante\Projetos\marketing-digital
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install google-cloud-bigquery pandas db-dtypes
```

Se o `Activate.ps1` for bloqueado: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

**Pendente depois disso:** testar a conexão via Python, criar o `.gitignore` (`.venv`,
`.env`, credenciais) e fazer o primeiro commit. Depois: modelagem e dashboard.
