require("dotenv").config();
process.env.DATABASE_URL = process.env.DIRECT_URL;

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const checks = [
  ["Products", `SELECT id, name FROM "Product"
    WHERE id IN ('2352', '7743')`],

  ["Variants", `SELECT id, sku, "productId" FROM "Variant"
    WHERE id IN (
      'f9b5be24-1361-45df-aefb-e140524ec2dc',
      '09492d79-33ae-4235-a1d2-0d73a0e5772a'
    )`],

  ["Product Images", `SELECT id, "productId", url FROM "ProductImage"
    WHERE id IN (
      'c6d88636-1ba3-4366-8a3b-5928e1ba49c7',
      '6a268d95-8210-4dfd-87b9-20996e5d7b0d',
      'bf90cdf4-d3be-4ab3-bba3-297b7d62b308'
    )`],

  ["Order Items", `SELECT id, "orderId", "productId", "variantId"
    FROM "OrderItem"
    WHERE id IN (
      'f784482e-40bc-41d7-b089-ff9eff18bcfe',
      '3e81e858-796d-445d-a30a-08708fc7fce8'
    )`],

  ["Stock Movements", `SELECT id, "variantId", delta, reason
    FROM "StockMovement"
    WHERE id IN (
      '8b700239-0900-4bf0-8c94-21690d4b8065',
      '82d4c81f-9585-4c32-be6b-58d91251337b',
      '4d959446-41bf-4505-a26d-39a52ca03425',
      'c6d6105e-b28a-4550-b01b-52e864ea165f'
    )`],

  ["Original Orders", `SELECT id FROM "Order"
    WHERE id IN (
      'bab9cd6b-ec7f-49db-a65b-fd16a88cfc33',
      'efbec0b6-f4ec-41c2-9e78-02671a2ceb3b'
    )`]
];

async function main() {
  for (const [name, sql] of checks) {
    const rows = await prisma.$queryRawUnsafe(sql);
    console.log("\n========== " + name + " ==========");
    console.log("Conflicting records:", rows.length);
    console.table(rows);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
