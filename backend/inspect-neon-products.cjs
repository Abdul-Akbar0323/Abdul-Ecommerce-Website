require("dotenv").config();
process.env.DATABASE_URL = process.env.DIRECT_URL;

const { PrismaClient } = require("@prisma/client");
const fs = require("fs");

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    where: {
      id: {
        in: ["2352", "7743", "nova-105", "24", "nova-139"]
      }
    }
  });

  const output = process.env.USERPROFILE + "/Desktop/neon-matching-products.json";

  fs.writeFileSync(output, JSON.stringify(products, null, 2));

  console.log("Matching Neon records:", products.length);
  console.log("Saved to:", output);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
