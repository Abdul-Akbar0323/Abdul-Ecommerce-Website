import { db } from "./src/core.ts";

try {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const user = email
    ? await db.user.findUnique({ where: { email } })
    : null;

  console.log("Admin account exists:", !!user);
  console.log("Account role:", user?.role ?? "Not found");
} finally {
  await db.$disconnect();
}
