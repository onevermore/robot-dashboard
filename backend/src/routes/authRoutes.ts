import express from "express"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import prisma from "../config/prisma"

const router = express.Router()


router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body

        // Ищем пользователя в базе
        const user = await prisma.user.findUnique({
            where: { email }
        })

        if (!user) {
            res.status(401).json({ error: "Error: wrong email or password" })
            return
        }

        // Проверяем пароль
        const isValid = await bcrypt.compare(password, user.passwordHash)

        if (!isValid) {
            res.status(401).json({ error: "Error: wrong email or password" })
            return
        }

        // Создаём JWT токен
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET || "secret",
            { expiresIn: "24h" }
        )

        res.json({ token })
    } catch (error) {
        res.status(500).json({ error: "Server error" })
    }
})

export default router