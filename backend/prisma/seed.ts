import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import Chance from "chance";
import { logger } from "../src/shared/utils/logger";

const prisma = new PrismaClient();
const chance = new Chance();

async function seedUsers(count = 5) {
  logger.info(`Seeding ${count} users...`);

  const users: Array<{
    id: string;
    email: string;
    password: string;
    name: string | null;
    createdAt: Date;
  }> = [];
  for (let i = 0; i < count; i++) {
    const hashed = await bcrypt.hash("password123", 10);
    const user = await prisma.user.create({
      data: {
        email: chance.email().toLowerCase(),
        password: hashed,
        name: chance.name(),
      },
    });
    users.push(user);
  }

  logger.info("Users seeded successfully.");
  return users;
}

async function seedInvoices(users: any[], count = 10) {
  logger.info(`Seeding ${count} invoices...`);

  const invoices: Array<{
    id: string;
    invoiceNumber: string;
    issueDate: Date;
    dueDate: Date;
    status: string;
    totalAmount: any;
    balance: any;
    currency: string;
    customerName: string;
    customerEmail: string | null;
    createdById: string | null;
    createdAt: Date;
    updatedAt: Date;
  }> = [];

  for (let i = 0; i < count; i++) {
    const user = chance.pickone(users);
    const totalAmount = chance.floating({ min: 500, max: 5000, fixed: 2 });

    const invoice = await prisma.invoice.create({
      data: {
        invoiceNumber: `INV-${chance.string({
          length: 6,
          pool: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
        })}`,
        issueDate: chance.date({ year: 2024 }),
        dueDate: chance.date({ year: 2025 }),
        status: chance.pickone(["ISSUED", "PENDING", "PAID"]),
        totalAmount,
        balance: totalAmount,
        currency: "INR",
        customerName: chance.name(),
        customerEmail: chance.email(),
        createdById: user.id,
        lines: {
          create: Array.from({
            length: chance.integer({ min: 1, max: 4 }),
          }).map(() => {
            const quantity = chance.integer({ min: 1, max: 5 });
            const unitPrice = chance.floating({ min: 100, max: 1000, fixed: 2 });
            const tax = unitPrice * 0.18;
            const total = quantity * (unitPrice + tax);
            return {
              description: chance.sentence({ words: 3 }),
              quantity,
              unitPrice,
              tax,
              total,
            };
          }),
        },
      },
    });

    invoices.push(invoice);
  }

  logger.info("Invoices seeded successfully.");
  return invoices;
}

async function seedPayments(users: any[], invoices: any[]) {
  logger.info("Seeding payments...");

  for (const invoice of invoices) {
    const user = users.find((u) => u.id === invoice.createdById);
    const shouldPay = chance.bool({ likelihood: 60 });

    if (shouldPay) {
      const amountPaid = Number(invoice.totalAmount);

      await prisma.payment.create({
        data: {
          invoiceId: invoice.id,
          amount: amountPaid,
          currency: "INR",
          method: chance.pickone(["CARD", "BANK_TRANSFER", "UPI"]),
          reference: chance.string({
            length: 10,
            pool: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
          }),
          createdById: user.id,
          status: "PAID",
        },
      });

      await prisma.invoice.update({
        where: { id: invoice.id },
        data: {
          status: "PAID",
          balance: 0,
        },
      });
    }
  }

  logger.info("Payments seeded successfully.");
}

async function main() {
  logger.info("Starting database seed...");

  await prisma.payment.deleteMany();
  await prisma.invoiceLine.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.user.deleteMany();

  const users = await seedUsers(5);
  const invoices = await seedInvoices(users, 15);
  await seedPayments(users, invoices);

  logger.info("Database seed completed successfully.");
}

main()
  .catch((e) => {
    logger.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
