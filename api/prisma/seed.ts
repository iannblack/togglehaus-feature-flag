import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com", role: "ADMIN" as any },
  });
  await prisma.flag.createMany({
    data: [
      { key: "new_checkout", description: "New checkout flow", enabled: false, tags: ["checkout"] },
      { key: "beta_banner", description: "Shows beta banner", enabled: true, tags: ["marketing"] },
    ],
    skipDuplicates: true,
  });
}

main().finally(() => prisma.$disconnect());
