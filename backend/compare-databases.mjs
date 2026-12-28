import fs from "node:fs";
import dotenv from "dotenv";

const local = dotenv.parse(fs.readFileSync(".env"));
const production = dotenv.parse(fs.readFileSync(".env.production.check"));

function databaseInfo(value) {
  if (!value) return "NOT CONFIGURED";
  try {
    const url = new URL(value);
    return {
      host: url.hostname,
      database: url.pathname
    };
  } catch {
    return "INVALID DATABASE URL";
  }
}

console.log("LOCAL DATABASE:");
console.log(databaseInfo(local.DATABASE_URL));

console.log("\nVERCEL PRODUCTION DATABASE:");
console.log(databaseInfo(production.DATABASE_URL));
