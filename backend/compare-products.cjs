const fs = require("fs");

const originalText = fs.readFileSync(
  process.env.USERPROFILE + "/Desktop/original-products.csv",
  "utf8"
).replace(/^\uFEFF/, "");

const original = originalText
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map(line => {
    const [id, ...name] = line.split(",");
    return { id: id.trim(), name: name.join(",").trim() };
  });

const neon = JSON.parse(
  fs.readFileSync(
    process.env.USERPROFILE + "/Desktop/neon-products.json",
    "utf8"
  )
);

const originalIds = new Set(original.map(p => String(p.id)));
const neonIds = new Set(neon.map(p => String(p.id)));

console.log("\n========== SUMMARY ==========");
console.log("Original products:", original.length);
console.log("Neon products:", neon.length);

console.log("\n========== MISSING FROM NEON ==========");
console.table(original.filter(p => !neonIds.has(p.id)));

console.log("\n========== EXTRA IN NEON ==========");
console.table(neon.filter(p => !originalIds.has(String(p.id))));

console.log("\n========== SAME ID, DIFFERENT NAME ==========");
const neonById = new Map(neon.map(p => [String(p.id), p.name]));

console.table(
  original.filter(p =>
    neonById.has(p.id) &&
    neonById.get(p.id) !== p.name
  ).map(p => ({
    id: p.id,
    originalName: p.name,
    neonName: neonById.get(p.id)
  }))
);
