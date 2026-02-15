import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      provider: true,
      createdAt: true,
    }
  });
  console.log('Current Users in Database:');
  console.table(users);

  const otps = await prisma.otp.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5
  });
  console.log('Recent OTPs:');
  console.table(otps);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
