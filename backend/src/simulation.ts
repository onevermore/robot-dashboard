import { WebSocketServer, WebSocket } from "ws"
import { Server } from "http"
import Redis from "ioredis"
import prisma from "./config/prisma"

const CHANNEL = "robot_positions"

const publisher = new Redis(process.env.REDIS_URL || "redis://localhost:6379")
const subscriber = new Redis(process.env.REDIS_URL || "redis://localhost:6379")

let wss: WebSocketServer
let simulationInterval: NodeJS.Timeout | null = null

export function startWebSocketServer(server: Server) {
    wss = new WebSocketServer({ server })

    wss.on("connection", (ws) => {
        console.log("Client connected with WebSocket")

        ws.on("message", (message) => {
            try {
                const data = JSON.parse(message.toString())

                if (data.type === "START_SIMULATION") {
                    startSimulation()
                    ws.send(JSON.stringify({ type: "SIMULATION_STATUS", running: true }))
                }

                if (data.type === "STOP_SIMULATION") {
                    stopSimulation()
                    ws.send(JSON.stringify({ type: "SIMULATION_STATUS", running: false }))
                }
            } catch (e) {
                console.error("Message parsing error:", e)
            }
        })

        ws.on("close", () => console.log("Клиент отключился"))
    })

    subscriber.subscribe(CHANNEL, (err) => {
        if (err) {
            console.error("Error: Subscribe to Redis:", err)
            return
        }
        console.log(`Subscribed to Redis channel: ${CHANNEL}`)
    })

    subscriber.on("message", (channel, message) => {
        if (channel !== CHANNEL) return

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message)
            }
        })
    })

    console.log("WebSocket server started")
}

export function startSimulation() {
    if (simulationInterval) return

    simulationInterval = setInterval(async () => {
        try {
            const robots = await prisma.robot.findMany()

            for (const robot of robots) {
                const lat = parseFloat((47.3 + Math.random() * 7.5).toFixed(6))
                const lon = parseFloat((6.0 + Math.random() * 9.0).toFixed(6))

                const updated = await prisma.robot.update({
                    where: { id: robot.id },
                    data: {
                        lat,
                        lon,
                        status: "moving",
                        positions: {
                            create: { lat, lon }
                        }
                    }
                })

                await publisher.publish(CHANNEL, JSON.stringify({
                    type: "ROBOT_MOVED",
                    robot: updated
                }))
            }
        } catch (error) {
            console.error("Simulation error:", error)
        }
    }, 2000)

    console.log("Simulation started")
}

export function stopSimulation() {
    if (simulationInterval) {
        clearInterval(simulationInterval)
        simulationInterval = null
        console.log("Simulation stopped")
    }

    prisma.robot.updateMany({
        data: { status: "idle" }
    }).catch(console.error)
}

export function isSimulationRunning() {
    return simulationInterval !== null
}