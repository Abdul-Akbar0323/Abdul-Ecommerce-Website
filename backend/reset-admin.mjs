import { db, passwordHash } from "./src/core.ts";

try {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password || password.length < 12) {
    throw new Error("ADMIN_EMAIL or valid ADMIN_PASSWORD is missing.");
  }

  const user = await db.user.findUnique({ where: { email } });

  if (!user || user.role !== "ADMIN") {
    throw new Error("Administrator account not found.");
  }

  const digest = await passwordHash(password);

  await db.$transaction([
    db.user.update({
      where: { id: user.id },
      data: { passwordHash: digest }
    }),
    db.session.deleteMany({
      where: { userId: user.id }
    })
  ]);

  console.log("Administrator password reset successfully.");
} catch (error) {
  console.error("Password reset failed:", error.message);
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
