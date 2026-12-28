require("dotenv").config();
process.env.DATABASE_URL = process.env.DIRECT_URL;

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const tables = ["ProductImage", "StockMovement", "OrderItem"];

  for (const table of tables) {
    const columns = await prisma.$queryRaw`
      SELECT column_name, data_type, is_nullable
      FROM information_schema.columns
      WHERE table_schema = 'public'
      AND table_name = ${table}
      ORDER BY ordinal_position
    `;

    console.log("\n========== " + table + " ==========");
    console.table(columns);
  }

  const constraints = await prisma.$queryRaw`
    SELECT
      tc.table_name,
      tc.constraint_name,
      tc.constraint_type,
      kcu.column_name
    FROM information_schema.table_constraints tc
    LEFT JOIN information_schema.key_column_usage kcu
      ON tc.constraint_name = kcu.constraint_name
      AND tc.table_schema = kcu.table_schema
    WHERE tc.table_schema = 'public'
      AND tc.table_name IN ('ProductImage', 'StockMovement', 'OrderItem')
    ORDER BY tc.table_name, tc.constraint_type
  `;

  console.log("\n========== Constraints ==========");
  console.table(constraints);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
