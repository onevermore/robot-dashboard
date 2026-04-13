import React from "react"
import type { Robot } from "../../types/robot"

interface Props {
    robots: Robot[]
    selectedRobotId: number | null
    onSelect: (id: number) => void
}

const RobotRow = React.memo(({ robot, isSelected, onSelect }: {
    robot: Robot
    isSelected: boolean
    onSelect: (id: number) => void
}) => (
    <div
        onClick={() => onSelect(robot.id)}
        className={`flex items-center justify-between rounded-md border p-3 cursor-pointer transition-colors ${
            isSelected
                ? "bg-yellow-50 border-yellow-300"
                : "bg-white border-gray-200 hover:bg-gray-50"
        }`}
    >
        <div>
            <p className="text-sm font-medium text-gray-900">{robot.name}</p>
            <p className="text-xs text-gray-500">
                {robot.lat.toFixed(4)}, {robot.lon.toFixed(4)}
            </p>
        </div>
        <span className={`text-xs font-medium px-2 py-1 rounded-full border ${
            robot.status === "moving"
                ? "bg-orange-100 text-orange-700 border-orange-300"
                : "bg-green-100 text-green-700 border-green-300"
        }`}>
            {robot.status}
        </span>
    </div>
))

export default function RobotList({ robots, selectedRobotId, onSelect }: Props) {
    return (
        <div className="flex flex-col gap-2 mt-5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Roboter ({robots.length})
            </h2>
            <div className="flex flex-col gap-1">
                {robots.map(robot => (
                    <RobotRow
                        key={robot.id}
                        robot={robot}
                        isSelected={robot.id === selectedRobotId}
                        onSelect={onSelect}
                    />
                ))}
            </div>
        </div>
    )
}