import { useEffect, useRef } from "react"
import {WS_URL} from "../api/config.ts";

interface WebSocketMessage {
    type: string
    robot?: any
    running?: boolean
}

export function useWebSocket(onMessage: (data: WebSocketMessage) => void) {
    const ws = useRef<WebSocket | null>(null)

    useEffect(() => {
        ws.current = new WebSocket(WS_URL)

        ws.current.onmessage = (event) => {
            const data = JSON.parse(event.data)
            onMessage(data)
        }

        ws.current.onopen = () => console.log("WebSocket connected")
        ws.current.onclose = () => console.log("WebSocket disconnected")

        return () => ws.current?.close()
    }, [])

    const send = (data: object) => {
        if (ws.current?.readyState === WebSocket.OPEN) {
            ws.current.send(JSON.stringify(data))
        }
    }

    return { send }
}