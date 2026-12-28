import fs from "node:fs";
import dotenv from "dotenv";

const env = dotenv.parse(fs.readFileSync(".env.production.check"));
const value = env.DATABASE_URL;

console.log("DATABASE_URL configured:", !!value);
console.log("Value length:", value?.length ?? 0);
console.log("Starts with PostgreSQL protocol:", /^postgres(ql)?:\/\//i.test(value || ""));
console.log("Contains whitespace:", /\s/.test(value || ""));

try {
  const url = new URL(value.trim());
  console.log("Protocol:", url.protocol);
  console.log("Hostname:", url.hostname);
  console.log("Database:", url.pathname);
} catch {
  console.log("Production URL could not be parsed.");
}
