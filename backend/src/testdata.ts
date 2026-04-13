import "dotenv/config"
import bcrypt from "bcryptjs"
import prisma from "./config/prisma"

async function addTestData() {
    // Add test user
    const passwordHash = await bcrypt.hash("test123", 10)
    await prisma.user.upsert({
        where: { email: "admin@test.com" },
        update: {},
        create: {
            email: "admin@test.com",
            passwordHash
        }
    })


    // Add some random robots
    const robotCount = await prisma.robot.count()
    if (robotCount === 0) {
        await prisma.robot.createMany({
            data: [
                { name: "Robot-1", lat: 52.52, lon: 13.40 },
                { name: "Robot-2", lat: 48.13, lon: 11.57 },
                { name: "Robot-3", lat: 53.55, lon: 10.00 },
                { name: "Robot-4", lat: 50.93, lon: 6.96 },
            ]
        })

    }
}

addTestData()
    .catch(console.error)
    .finally(() => prisma.$disconnect())