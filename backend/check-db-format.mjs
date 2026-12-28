import fs from "node:fs";
import dotenv from "dotenv";

const env = dotenv.parse(fs.readFileSync(".env.production.check"));
const value = env.DATABASE_URL || "";

console.log("Length:", value.length);
console.log("Looks like a placeholder:", /hidden|placeholder|undefined|redacted/i.test(value));
console.log("Starts with postgres:", value.startsWith("postgres"));
console.log("Contains @:", value.includes("@"));
console.log("Contains ://:", value.includes("://"));
