process.env.DATABASE_URL = process.env.DIRECT_URL;
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const tables = ["Product", "Category", "Collection", "Review", "ProductImage", "Variant", "User", "Order", "SiteContent"];

  for (const table of tables) {
    const result = await prisma.$queryRawUnsafe(
      `SELECT COUNT(*)::int AS total FROM "${table}"`
    );
    console.log(table + ": " + result[0].total);
  }
}

main().catch(console.error).finally(() => prisma.$disconnect());
