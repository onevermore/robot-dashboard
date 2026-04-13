import {PrismaClient} from "@prisma/client/extension";

const prisma = new PrismaClient({
    log: ['query', 'error', 'warn'],
})

async function main() {
    await prisma.$connect()
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect())