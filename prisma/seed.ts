import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clear existing data
  await prisma.activity.deleteMany();
  await prisma.engineer.deleteMany();

  // Create sample engineers
  const engineer1 = await prisma.engineer.create({
    data: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      counter: 5,
      activities: {
        create: [
          { description: 'Completed feature X' },
          { description: 'Fixed bug Y' },
          { description: 'Code review for PR #123' },
        ],
      },
    },
  });

  const engineer2 = await prisma.engineer.create({
    data: {
      name: 'Bob Smith',
      email: 'bob@example.com',
      counter: 3,
      activities: {
        create: [
          { description: 'Implemented API endpoint' },
          { description: 'Updated documentation' },
        ],
      },
    },
  });

  console.log('Seeding completed successfully!');
  console.log({ engineer1, engineer2 });
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
