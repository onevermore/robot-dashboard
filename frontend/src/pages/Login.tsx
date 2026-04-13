import { useFormik } from "formik"
import { z } from "zod"
import { toFormikValidationSchema } from "zod-formik-adapter"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import { login } from "../api/routes/auth"
import Button from "../components/ui/Button.tsx"

const LoginSchema = z.object({
    email: z.string().email("Ungültige E-Mail"),
    password: z.string().min(1, "Bitte Passwort eingeben")
})

export default function Login() {
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const { values, errors, touched, handleChange, handleSubmit } = useFormik({
        initialValues: { email: "", password: "" },
        validationSchema: toFormikValidationSchema(LoginSchema),
        onSubmit: async (values) => {
            setLoading(true)
            setError("")
            try {
                const response = await login({
                    email: values.email,
                    password: values.password
                })
                localStorage.setItem("token", response.data.token)
                navigate("/dashboard")
            } catch (e) {
                setError("Ungültige E-Mail oder Passwort")
            } finally {
                setLoading(false)
            }
        }
    })

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8 shadow-sm">

                <div className="mb-6 text-center">
                    <h1 className="text-xl font-semibold text-gray-900">Robot Monitor</h1>
                    <p className="mt-1 text-sm text-gray-500">Sign in to continue</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Email"
                            value={values.email}
                            onChange={handleChange}
                            className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-400 focus:ring-0 transition-colors"
                        />
                        {touched.email && errors.email && (
                            <p className="mt-1 text-xs text-red-500">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Passwort"
                            value={values.password}
                            onChange={handleChange}
                            className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-400 focus:ring-0 transition-colors"
                        />
                        {touched.password && errors.password && (
                            <p className="mt-1 text-xs text-red-500">{errors.password}</p>
                        )}
                    </div>

                    {error && (
                        <p className="text-xs text-red-800 mb-3">{error}</p>
                    )}

                    <Button type="submit" disabled={loading}>
                            {loading ? "Loading..." : "Sign In"}
                    </Button>
                </form>
            </div>
        </div>
    )
}