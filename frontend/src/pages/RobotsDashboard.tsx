import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useWebSocket } from "../hooks/useWebSocket"
import type { Robot } from "../types/robot.ts"
import { getRobots } from "../api/routes/robots"
import RobotsMap from "../components/RobotsMap/RobotsMap.tsx"
import RobotList from "../components/RobotList/RobotList.tsx"
import Button from "../components/ui/Button.tsx";

export default function RobotsDashboard() {
    const [robots, setRobots] = useState<Robot[]>([])
    const [simRunning, setSimRunning] = useState(false)
    const [selectedRobotId, setSelectedRobotId] = useState<number | null>(null)
    const navigate = useNavigate()

    useEffect(() => {
        getRobots()
            .then(res => setRobots(res.data))
            .catch(() => navigate("/login"))
    }, [])

    const { send } = useWebSocket((data) => {
        if (data.type === "ROBOT_MOVED" && data.robot) {
            setRobots(prev =>
                prev.map(r => r.id === data.robot.id ? data.robot : r)
            )
        }
        if (data.type === "SIMULATION_STATUS") {
            setSimRunning(data.running ?? false)
            if (!data.running) {
                setRobots(prev => prev.map(r => ({ ...r, status: "idle" })))
            }
        }
    })

    const handleLogout = () => {
        localStorage.removeItem("token")
        navigate("/login")
    }

    return (
        <div className="p-5">
            <div className='flex justify-between items-center mb-5'>
                <h1>Virtuelle Roboter-Dashboard</h1>
                <div style={{ display: "flex", gap: 10 }}>
                    <Button onClick={() => send({ type: "START_SIMULATION" })} disabled={simRunning}>
                        ▶ Start
                    </Button>
                    <Button onClick={() => send({ type: "STOP_SIMULATION" })} disabled={!simRunning}>
                        □ Stop
                    </Button>

                    <Button onClick={handleLogout}>
                        Logout
                    </Button>
                </div>
            </div>

            <div className="flex gap-4">
                <div className="flex-1">
                    <RobotsMap robots={robots} selectedRobotId={selectedRobotId} />
                </div>
                <div className="w-72 overflow-y-auto max-h-[600px]">
                    <RobotList
                        robots={robots}
                        selectedRobotId={selectedRobotId}
                        onSelect={setSelectedRobotId}
                    />
                </div>
            </div>
        </div>
    )
}