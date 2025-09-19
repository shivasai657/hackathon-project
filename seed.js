import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { phone: "+919900112233" },
    update: {},
    create: { phone: "+919900112233", name: "Demo Farmer", role: "farmer" },
  });
  console.log("Seed complete: +919900112233 / OTP will be printed on request");
}
main().finally(() => prisma.$disconnect());
