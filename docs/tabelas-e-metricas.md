# Tabelas e métricas do dashboard

As 4 marts (ouro) importadas no Power BI e as métricas que dá para tirar de cada uma.
Números conferidos no modelo do Power BI em 08/12/2026.

## Visão geral

| Tabela | Uma linha = | Linhas | Responde |
|---|---|---|---|
| `fct_sessions` | uma sessão (visita) | 360.129 | Canais, funil, dispositivo, país, novos × recorrentes |
| `fct_purchases` | uma compra (pedido) | 5.372 | Receita, ticket médio, cupom, frete |
| `mart_product_daily` | um produto num dia | 51.116 | Produtos e categorias |
| `mart_cohort_weekly` | uma turma × semana desde a 1ª visita | 104 | Retenção |

Relação a criar: `fct_purchases.session_key` → `fct_sessions.session_key` (muitos para um).
A `mart_product_daily` e a `mart_cohort_weekly` ficam soltas, ligadas só ao calendário.

## `fct_sessions`

No Power BI as colunas estão com apelido em português (query em
`Dashboards/queries/fct_sessions.sql`).

| Bloco | Colunas (Power BI) |
|---|---|
| Quem e quando | `session_key`, `id_usuario`, `data`, `usuario_novo` |
| De onde veio | `canal`, `origem`, `midia` |
| Dispositivo e local | `dispositivo`, `navegador`, `pais` |
| Comportamento | `pageviews`, `sessao_engajada`, `tempo_engajado_seg` |
| Funil | `viu_produto`, `adicionou_carrinho`, `iniciou_checkout`, `comprou` |
| Resultado | `transacoes`, `receita` |

Números: 270.154 usuários; 261.238 sessões de usuário novo (72,5%); 320.096 sessões engajadas
(88,9%).

**Funil (sessões que passaram pela etapa):**

| Etapa | Sessões | ÷ etapa anterior |
|---|---|---|
| Viu produto | 77.020 | — |
| Adicionou ao carrinho | 15.188 | 19,7% |
| Iniciou checkout | 11.106 | 73,1% |
| Comprou | 4.848 | 43,7% |

O maior vazamento é entre ver o produto e pôr no carrinho.

## `fct_purchases`

Colunas: `transaction_key`, `transaction_id`, `session_key`, `user_pseudo_id`, `purchase_date`,
`purchase_datetime`, `revenue`, `tax_value`, `shipping_value`, `total_item_quantity`, `currency`,
`payment_type`, `shipping_tier`, `coupon`.

Números: 5.372 compras, US$ 340.647 de receita, 21.428 unidades, US$ 28.212 de imposto.

Qualidade das colunas:
- `shipping_value`: **vazia** em todas as linhas. Não usar.
- `payment_type`: só "Pay with credit card" (4.922) ou vazio (450). Não serve para análise.
- `coupon`: preenchido em 2.799 compras (52%). Dá para comparar com × sem cupom.
- `shipping_tier`: preenchido em 3.922 compras (73%).

## `mart_product_daily`

Colunas: `event_date`, `item_id`, `item_name`, `item_category`, `item_views`, `add_to_carts`,
`checkouts`, `units_purchased`, `item_revenue`.

Números: 1.394 produtos, 76 categorias, 21.428 unidades compradas (bate com a `fct_purchases`),
US$ 340.601 de receita (diferença de US$ 46 para a `fct_purchases`, já documentada).

**Atenção:** `item_views` (2,7 mi) e `add_to_carts` (667 mil) contam **itens dentro dos
eventos**, não sessões nem eventos. São muito maiores que as 77 mil sessões que viram produto.
Usar para comparar produtos entre si (ranking, taxa visto → comprado), **não** como total de
visualizações do site. Conferir a origem desse volume antes de publicar.

## `mart_cohort_weekly`

Colunas: `cohort_week`, `weeks_since_first_visit`, `cohort_size`, `active_users`, `retention_rate`.

14 turmas. A primeira (26/10/2020) e a última são semanas parciais: os dados começam em
01/11/2020, um domingo.

**Retenção na semana 1** (quantos da turma voltaram na semana seguinte):

| Turma | Tamanho | Semana 1 |
|---|---|---|
| 02/11/2020 | 16.732 | 4,2% |
| 16/11/2020 | 17.100 | 5,2% |
| 30/11/2020 | 21.436 | 5,0% |
| 14/12/2020 | 24.477 | 2,8% |
| 28/12/2020 | 16.463 | 2,4% |
| 18/01/2021 | 20.472 | 4,0% |

Quem chega no fim de dezembro volta menos (comprador de presente de Natal).

## Métricas

| Métrica | Como calcular | Tabela | Pergunta |
|---|---|---|---|
| Sessões | `COUNTROWS` (uma linha = uma sessão) | `fct_sessions` | 1, 5, 6 |
| Usuários | `DISTINCTCOUNT(id_usuario)` | `fct_sessions` | 7 |
| Conversões | `COUNTROWS` | `fct_purchases` | 2 |
| Receita | `SUM(revenue)` | `fct_purchases` | 1, 2, 6 |
| Taxa de conversão | sessões com `comprou` ÷ sessões (**1,35%**) | `fct_sessions` | 1, 5, 6 |
| Compras por sessão | conversões ÷ sessões (1,49%) | ambas | — |
| Ticket médio | receita ÷ conversões (US$ 63,41) | `fct_purchases` | 2 |
| Receita por sessão | receita ÷ sessões (US$ 0,95) | ambas | 1 |
| Itens por pedido | `SUM(total_item_quantity)` ÷ conversões (~4) | `fct_purchases` | 2 |
| Taxa de cada etapa do funil | sessões com a etapa ÷ sessões com a anterior | `fct_sessions` | 3 |
| Abandono de carrinho | 1 − compraram ÷ adicionaram ao carrinho | `fct_sessions` | 3 |
| Taxa de engajamento | sessões engajadas ÷ sessões (88,9%) | `fct_sessions` | — |
| % de usuários novos | sessões de novos ÷ sessões | `fct_sessions` | 7 |
| % de compras com cupom | compras com `coupon` ÷ conversões | `fct_purchases` | 2 |
| Taxa visto → comprado por produto | `units_purchased` ÷ `item_views` | `mart_product_daily` | 4 |
| Retenção semana N | `retention_rate` com `weeks_since_first_visit` = N | `mart_cohort_weekly` | 7 |

**Por que 1,35% e 1,49%:** a taxa de conversão conta **sessões** que compraram (4.848); a
compras por sessão conta **pedidos** (5.372). Algumas sessões têm mais de um pedido. O KPI
oficial é 1,35%.

Regras para o DAX:
- Sessões e usuários não se somam entre dias: contar na tabela de fatos.
- Taxas são calculadas sobre os totais, não como média de taxas. Vale para a retenção: a
  retenção média de várias turmas é `SUM(active_users) ÷ SUM(cohort_size)`, não a média de
  `retention_rate`.

## Pontos de atenção

- **CTR de banner interno** (`select_promotion` ÷ `view_promotion`): KPI da Fase 3 que nenhuma
  mart cobre. Exige uma mart nova a partir da `stg_events`.
- **Canal:** cerca de 1/3 da origem é `(data deleted)`, `<Other>` ou `(not set)`. Mostrar como
  "Não identificado".
- **Data/hora automática** do Power BI está ligada e cria tabelas de datas escondidas. Desligar
  quando a tabela calendário for criada.
