import fs from "node:fs";
import dotenv from "dotenv";

const env = dotenv.parse(fs.readFileSync(".env.production.check"));
const value = env.DATABASE_URL || "";

console.log("All characters identical:", value.length > 0 && [...value].every(c => c === value[0]));
console.log("Contains only masking characters:", /^[*xX#]+$/.test(value));
console.log("First character type:", /^[a-zA-Z]/.test(value) ? "Letter" : "Not a letter");
