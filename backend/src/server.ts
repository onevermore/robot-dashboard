import "dotenv/config"
import http from "http"
import app from "./app"
import { startWebSocketServer } from "./simulation"

const PORT = process.env.PORT || 5000

const server = http.createServer(app)

startWebSocketServer(server)

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})