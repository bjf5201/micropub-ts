import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './generated/prisma/client';

const connectionString = `${process.env.DATABASE_URL}`

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

async function testConnection() {
    try {
        await prisma.$connect();
        console.log('Database connection established successfully.');
        return true;
    } catch (err) {
        console.error(`Unable to connect to the database: ${err}`);
        return false;
    }
}

export { prisma, testConnection };