require("dotenv").config();

process.env.DATABASE_URL = process.env.DIRECT_URL;

const { PrismaClient } = require("@prisma/client");
const fs = require("fs");

const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    select: {
      id: true,
      name: true
    },
    orderBy: {
      name: "asc"
    }
  });

  const output = process.env.USERPROFILE + "/Desktop/neon-products.json";

  fs.writeFileSync(output, JSON.stringify(products, null, 2));

  console.log("Neon products exported:", products.length);
  console.log("File:", output);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
