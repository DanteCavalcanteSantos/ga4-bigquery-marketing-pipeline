// Categoria principal do produto a partir do item_category do GA4.
// No GA4, o mesmo produto chega com categorias diferentes conforme a página (ex.: "Apparel",
// "Home/Apparel/Men's / Unisex/", "Sale", "Shop by Brand"). Aqui o primeiro trecho do caminho
// vira um tipo de produto; coleções de vitrine (Sale, New, Shop by Brand...) ficam de fora (NULL)
// e o produto recebe o tipo que mais aparece nos eventos dele.
// Reaproveitável: ajuste a lista à árvore de categorias da loja do cliente.
const GROUPS = {
  "Apparel": ["Apparel", "Men's", "Men's T-Shirts", "Men's Warm Gear", "Women's", "Women's T-Shirts",
    "Women's Warm Gear", "Kids", "Kids-Youth", "Kid's-Infant", "Kid's-Toddler", "Hats"],
  "Drinkware": ["Drinkware", "Mugs & Tumblers", "Water Bottles"],
  "Bags": ["Bags", "Backpacks", "Shopping and Totes", "More Bags"],
  "Office & Stationery": ["Stationery", "Office", "Notebooks", "Notebooks & Journals", "Writing",
    "Writing Instruments"],
  "Lifestyle": ["Lifestyle", "Small Goods", "Fun"],
  "Accessories & Electronics": ["Accessories", "New-Accessories", "Electronics", "Electronics Accessories"],
  "Gift Cards": ["Gift Cards"],
};

// Primeiro trecho do caminho, sem o "Home/" do começo: "Home/Apparel/Men's/" -> "Apparel"
function firstSegment(categoryColumn) {
  return `TRIM(SPLIT(REGEXP_REPLACE(COALESCE(${categoryColumn}, ''), r'^Home/', ''), '/')[SAFE_OFFSET(0)])`;
}

function categoryGroup(categoryColumn) {
  const seg = firstSegment(categoryColumn);
  const esc = (s) => s.replace(/'/g, "\\'");
  const whens = Object.entries(GROUPS)
    .map(([group, list]) => `      WHEN ${seg} IN (${list.map((c) => `'${esc(c)}'`).join(", ")}) THEN '${esc(group)}'`)
    .join("\n");
  return `
    CASE
${whens}
      ELSE NULL
    END`;
}

module.exports = { categoryGroup };
