/* eslint-disable no-console */
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  const org = await prisma.org.upsert({
    where: { slug: 'applix' },
    update: {},
    create: { slug: 'applix', name: 'APPLIX' }
  });

  await prisma.user.upsert({
    where: { email: 'admin@applix.io' },
    update: {},
    create: {
      email: 'admin@applix.io',
      name: 'Admin',
      memberships: {
        create: [{ orgId: org.id, role: 'OWNER' }]
      }
    }
  });

  console.log('✅ Seed done');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
