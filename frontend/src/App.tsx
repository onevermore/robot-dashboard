import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./pages/Login"
import RobotsDashboard from "./pages/RobotsDashboard.tsx"
import NotFound from "./pages/NotFound.tsx";

// Защищённый роут — если нет токена, редиректим на логин
function PrivateRoute({ children }: { children: React.ReactNode }) {
    const token = localStorage.getItem("token")
    return token ? <>{children}</> : <Navigate to="/login" />
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                    path="/dashboard"
                    element={
                        <PrivateRoute>
                            <RobotsDashboard />
                        </PrivateRoute>
                    }
                />
                <Route path="/" element={<Navigate to="/dashboard" />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    )
}