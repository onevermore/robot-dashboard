import express from "express";
import prisma from "../config/prisma"
const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const robots = await prisma.robot.findMany()
        res.json(robots)
    } catch (error) {
        res.status(500).json({ error: "Server error occurred" })
    }
})

router.post("/", async (req, res) => {
    try {
        const { name, lat, lon } = req.body

        const robot = await prisma.robot.create({
            data: {
                name,
                lat: lat ?? 0,
                lon: lon ?? 0
            }
        })

        res.status(201).json(robot)
    } catch (error) {
        res.status(500).json({ error: "Server error occurred" })
    }
})


router.post("/:id/move", async (req, res) => {
    try {
        const id = parseInt(req.params.id)

        // Генерируем случайные координаты
        const lat = (Math.random() * 180 - 90).toFixed(6)
        const lon = (Math.random() * 360 - 180).toFixed(6)

        const robot = await prisma.robot.update({
            where: { id },
            data: {
                lat: parseFloat(lat),
                lon: parseFloat(lon),
                status: "moving",
                positions: {
                    create: {
                        lat: parseFloat(lat),
                        lon: parseFloat(lon)
                    }
                }
            }
        })

        res.json(robot)
    } catch (error) {
        res.status(404).json({ error: "Robot not found" })
    }
})



export default router;