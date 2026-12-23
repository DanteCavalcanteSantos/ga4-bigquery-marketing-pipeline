// Agrupamento de canais a partir do medium da sessão.
// Reaproveitável em qualquer propriedade GA4: ajuste a lista ao padrão de UTM do cliente.
// Uma linha por canal: [medium, nome em inglês, nome em português].
// O dashboard em inglês usa a coluna `channel`; o dashboard em português usa `channel_pt`.
const CHANNELS = [
  ["organic", "Organic Search", "Busca orgânica"],
  ["cpc", "Paid Search", "Busca paga"],
  ["referral", "Referral", "Referência"],
  ["(none)", "Direct", "Direto"],
  ["affiliate", "Affiliates", "Afiliados"],
  ["email", "Email", "E-mail"],
];
const FALLBACK = { en: "Unattributed", pt: "Não identificado" };

function channelGroup(mediumColumn, lang = "en") {
  const idx = lang === "pt" ? 2 : 1;
  const whens = CHANNELS
    .map((c) => `      WHEN ${mediumColumn} = '${c[0]}' THEN '${c[idx]}'`)
    .join("\n");
  return `
    CASE
${whens}
      ELSE '${FALLBACK[lang === "pt" ? "pt" : "en"]}'
    END`;
}

module.exports = { channelGroup };
