/**
 * PrintFlow Database Seed Script
 * Populates initial data for development and testing.
 */

import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding PrintFlow database...');

  const company = await prisma.company.upsert({
    where: { id: 'seed-company-001' },
    update: {},
    create: {
      id: 'seed-company-001',
      name: 'PrintFlow Demo Shop',
      email: 'info@printflow-demo.com',
      phone: '+1-555-0100',
      address: '123 Print Street, Design City, DC 10001',
      website: 'https://printflow-demo.com',
      taxNumber: 'TAX-2024-001',
      currency: 'USD',
      taxRate: 15,
      settings: {
        create: {
          invoicePrefix: 'INV',
          orderPrefix: 'ORD',
          quotationPrefix: 'QUO',
          lowStockThreshold: 10,
        },
      },
    },
  });

  const passwordHash = await bcrypt.hash('Password123!', 12);

  const owner = await prisma.user.upsert({
    where: { email: 'owner@printflow.com' },
    update: {},
    create: {
      email: 'owner@printflow.com',
      passwordHash,
      firstName: 'Alex',
      lastName: 'Owner',
      role: UserRole.OWNER,
      isEmailVerified: true,
      companyId: company.id,
      employee: {
        create: {
          department: 'Management',
          position: 'Owner',
          salary: 8000,
          hireDate: new Date('2020-01-01'),
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: 'manager@printflow.com' },
    update: {},
    create: {
      email: 'manager@printflow.com',
      passwordHash,
      firstName: 'Sarah',
      lastName: 'Manager',
      role: UserRole.MANAGER,
      isEmailVerified: true,
      companyId: company.id,
      employee: {
        create: {
          department: 'Operations',
          position: 'Manager',
          salary: 5500,
          hireDate: new Date('2021-03-15'),
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: 'cashier@printflow.com' },
    update: {},
    create: {
      email: 'cashier@printflow.com',
      passwordHash,
      firstName: 'Mike',
      lastName: 'Cashier',
      role: UserRole.CASHIER,
      isEmailVerified: true,
      companyId: company.id,
    },
  });

  await prisma.user.upsert({
    where: { email: 'designer@printflow.com' },
    update: {},
    create: {
      email: 'designer@printflow.com',
      passwordHash,
      firstName: 'Emma',
      lastName: 'Designer',
      role: UserRole.DESIGNER,
      isEmailVerified: true,
      companyId: company.id,
      employee: {
        create: {
          department: 'Design',
          position: 'Senior Designer',
          salary: 4500,
          hireDate: new Date('2022-06-01'),
        },
      },
    },
  });

  console.log('✅ Seed completed successfully');
  console.log(`   Company: ${company.name}`);
  console.log(`   Owner: ${owner.email} / Password123!`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
