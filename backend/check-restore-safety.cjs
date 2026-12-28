require("dotenv").config();
process.env.DATABASE_URL = process.env.DIRECT_URL;

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const checks = [
    ["Categories", `
      SELECT id, name FROM "Category"
      WHERE id IN ('travel', 'fashion')
    `],
    ["Product slug conflicts", `
      SELECT id, slug, name FROM "Product"
      WHERE slug IN ('3144', '6623')
    `],
    ["Variant SKU conflicts", `
      SELECT id, sku, "productId" FROM "Variant"
      WHERE sku IN ('2514', '4345')
    `],
    ["Product table columns", `
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public'
      AND table_name = 'Product'
      ORDER BY ordinal_position
    `],
    ["Variant table columns", `
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public'
      AND table_name = 'Variant'
      ORDER BY ordinal_position
    `]
  ];

  for (const [name, sql] of checks) {
    const rows = await prisma.$queryRawUnsafe(sql);
    console.log("\n========== " + name + " ==========");
    console.table(rows);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
