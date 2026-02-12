
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  const analyses = await prisma.analysis.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5
  });
  console.log(JSON.stringify(analyses, null, 2));
  await prisma.$disconnect();
}

check();
