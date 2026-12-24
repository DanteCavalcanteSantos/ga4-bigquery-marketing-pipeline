# Dashboard: estrutura e to-do

> **Regra:** tudo que entra no **Power BI** entra também no **Claude Data**, com o mesmo layout.
> Medidas DAX em [`Dashboards/medidas.dax`](../Dashboards/medidas.dax).
> Claude Data: https://claude.ai/artifact/91sbAoniVFEi7p8yyzhmGM

**Legenda:** ✅ feito · 🟡 em andamento · ⬜ a fazer · ➖ não se aplica

---

## 🧭 Mapa

```
Dashboard (Power BI: 1280 × 1080 por página, com rolagem · Claude Data: uma página web)
│
├── 1. Overview        quanto veio, quanto vendeu           🟡
├── 2. Audiência       quem visita, de onde e quando        ✅
├── 3. Funil e canais  onde a venda se perde                🟡
├── 4. Produtos        o que vende                          ⬜
└── 5. Retenção        quem volta                           ⬜
```

Filtro em todas as páginas: **só o de data** (`dCalendario[Data]`, estilo "Entre"). Mais filtros poluem.

---

## Modelo (base de tudo)

| Item | Power BI | Claude Data |
|---|---|---|
| 4 marts em Import | ✅ | ➖ (consulta ao vivo) |
| `dCalendario` + relações (Única) + tabela de datas | ✅ | ➖ |
| Tabela `_Medidas` com pastas | ✅ | ➖ |
| `Last Refresh` (consulta) + `Last Refresh Text` | ✅ | ✅ (hora em que o Dataform recriou as marts) |
| Coluna `engagement_time_sec` na query da `fct_sessions` | ✅ | ✅ |

---

## 1. Overview

```
┌ Título · filtro de data · "Atualizado em" ───────────────────┐
├─────┬─────┬─────┬─────┬─────┬─────┤
│ Ses │ Usr │ Ped │ Rec │ Conv│ AOV │   6 cards
├─────────────────┬─────────────────┤
│ Sessões por dia │ Receita por dia │   linhas
├─────────────────┼─────────────────┤
│ Receita/canal   │ Funil           │   barras · funil
└─────────────────┴─────────────────┘
```

| Item | Medidas | Power BI | Claude Data |
|---|---|---|---|
| Título e subtítulo | — | ⬜ | ✅ |
| Filtro de data | `dCalendario[Data]` | ✅ | ✅ |
| Card "Atualizado em" | `Last Refresh Text` | ✅ | ✅ |
| 6 cards de KPI | `1. Base` + `2. Rates` | ✅ | ✅ |
| Sessões por dia | `Sessions` × `dCalendario[Data]` | ✅ | ✅ |
| Receita por dia | `Revenue` × `dCalendario[Data]` | ✅ | ✅ |
| Receita por canal | `Revenue` × `channel` | ✅ | ✅ |
| Funil | `3. Funnel` (4 medidas) | ✅ | ✅ |
| Frase-resumo (canal do topo) | — | ⬜ | ✅ |

---

## 2. Audiência

| # | Insight | Pergunta | Visual | Dados | Power BI | Claude Data |
|---|---|---|---|---|---|---|
| 1 | Dispositivo | Celular converte menos que desktop? | Barras: conversão e receita | `device_category` | ✅ | ✅ |
| 2 | Novo × recorrente | Quem volta compra mais? | Rosca (sessões; receita no Claude Data) | `is_new_user` | ✅ | ✅ |
| 3 | Dia da semana | Em que dia se vende mais? | Colunas + linha (sessões e conversão) | `dCalendario[Dia Semana]` | ✅ | ✅ |
| 4 | País | De onde vem a receita? | Mapa preenchido por conversão (barras top 10 no Claude Data) | `country` | ✅ | ✅ |
| 12 | Engajamento × compra | Quem fica mais tempo compra mais? | Colunas + linha por faixa (`Engagement Band`) | `engagement_time_sec` (já no modelo) | ✅ | ✅ |

## 3. Funil e canais

| # | Insight | Pergunta | Visual | Dados | Power BI | Claude Data |
|---|---|---|---|---|---|---|
| 6 | Funil por canal | Em que etapa cada canal perde gente? | Matriz canal × etapa (%) | `3. Funnel` + `channel` | ✅ | ✅ |
| — | Taxas do funil e abandono | Quanto passa de uma etapa à outra? | 3 cards + colunas das passagens | `3. Funnel\Rates` | ✅ | ✅ |
| 5 | Cupom | Pedido com cupom tem ticket maior? | Colunas: AOV com × sem cupom | `fct_purchases[coupon]` | ✅ | ✅ |

## 4. Produtos

| # | Insight | Pergunta | Visual | Dados | Power BI | Claude Data |
|---|---|---|---|---|---|---|
| 7 | Top produtos | O que mais vende? | Tabela top 10 | `mart_product_daily` | ✅ | ✅ |
| 8 | Pareto (80/20) | Poucos produtos fazem a maior parte da receita? | Barras + % acumulado | `mart_product_daily` | ✅ | ✅ |
| 9 | Vitrine que não vende | Muito visto e pouco comprado? | Dispersão | `item_views` ⚠️ só comparar | ✅ | ✅ |
| 10 | Categorias | Qual categoria puxa a receita? | Treemap | `item_main_category` (categoria principal, criada no pipeline em 24/12) | ✅ | ✅ |

## 5. Retenção

| # | Insight | Pergunta | Visual | Dados | Power BI | Claude Data |
|---|---|---|---|---|---|---|
| 11 | Coorte semanal | Quem chega volta nas semanas seguintes? | Matriz em escada + mapa de calor | `mart_cohort_weekly` | 🟡 trocar a hierarquia de datas por `cohort_week`; gradiente | ⬜ |
| — | Retenção na semana 1 | Quanto volta logo na semana seguinte? | Card (3,8%) | `Week 1 Retention` | 🟡 medidas aplicadas | ⬜ |

---

## Acabamento (no fim, nos dois)

| Item | Power BI | Claude Data |
|---|---|---|
| Formatar números (%, moeda, milhar) | ⬜ | ✅ |
| Design system (cores, fontes, cartão de KPI) | ⬜ tema `.json` | ⬜ |
| Títulos e textos em inglês (clientes de fora) | ⬜ | ✅ botão PT/EN |
| Notas de limitação (receita do fim de jan, origem ofuscada) | ⬜ | ✅ |

## ⚠️ Cuidados que valem para todas as páginas

- Eixo de data sempre com `dCalendario[Data]`, nunca a coluna da fato.
- Taxa: some antes de dividir. Nunca a média de uma coluna de %.
- A partir de 26/01/2021, a maioria dos pedidos vem sem receita: a queda é do dado.
