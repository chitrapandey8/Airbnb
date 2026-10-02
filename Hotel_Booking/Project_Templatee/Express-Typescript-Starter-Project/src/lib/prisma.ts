import dotenv from 'dotenv';
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";
dotenv.config();

console.log('Trying to connect with:');
console.log('  host:', process.env.DB_HOST);
console.log('  port:', process.env.DB_PORT || 3306);
console.log('  user:', process.env.DB_USER);
console.log('  database:', process.env.DB_NAME);
console.log('  password set:', !!process.env.DB_PASSWORD);



const adapter = new PrismaMariaDb({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_USER) || 3306,
  database: process.env.DB_NAME,
  connectionLimit: 5,
  allowPublicKeyRetrieval: true,
});
const prisma = new PrismaClient({ adapter });

export { prisma };