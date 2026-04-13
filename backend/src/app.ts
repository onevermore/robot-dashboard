import express from "express"
import cors from "cors"
import robotRoutes from "./routes/robotRoutes"
import {authMiddleware} from "./middleware/auth";
import authRoutes from "./routes/authRoutes";

const app = express()

app.use(express.json())


app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))


// public route
app.use("/auth", authRoutes)

// protected route
app.use("/robots", authMiddleware, robotRoutes)

export default app