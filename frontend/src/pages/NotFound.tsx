import { useNavigate } from "react-router-dom"
import Button from "../components/ui/Button"

export default function NotFound() {
    const navigate = useNavigate()

    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
            <h1 className="text-4xl font-bold text-gray-900">404</h1>
            <p className="text-gray-500">Seite nicht gefunden</p>
            <Button onClick={() => navigate("/dashboard")}>
                Zum Dashboard
            </Button>
        </div>
    )
}