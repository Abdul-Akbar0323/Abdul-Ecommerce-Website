import { db } from "./src/core.ts";

try {
  const admins = await db.user.findMany({
    where: { role: "ADMIN" },
    select: { email: true, role: true }
  });

  console.log("Admin accounts in local .env database:", admins.length);
  console.log(admins);
} finally {
  await db.$disconnect();
}
