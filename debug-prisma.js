const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
console.log("KEYS:", Object.keys(prisma));
console.log("ACCOUNT:", typeof prisma.account);
console.log("USER:", typeof prisma.user);
