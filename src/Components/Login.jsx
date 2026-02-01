import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TaskContext } from "../Contexts/TaskContext";

const Login = () => {

    const navigate = useNavigate()

    const context = useContext(TaskContext)
    const { fetchLogin, isAuthenticated } = context
    const [formData, setFormData] = useState({ email: "", password: "" })

    const handleChange = async (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleLogin = async (e) => {
        e.preventDefault()
        await fetchLogin(formData)
        if (isAuthenticated) {
            navigate('/')
        }
    }

    useEffect(() => {
        if (isAuthenticated) {
            navigate("/");
        }
    }, [isAuthenticated, navigate]);


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-semibold text-center mb-6 text-gray-800">
                    Login
                </h3>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            required
                            name="email"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            required
                            name="password"
                            autoComplete="true"
                            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
                    >
                        Login
                    </button>
                </form>

                <p className="text-center text-sm mt-4 text-gray-600">
                    Forgot Password?
                    <Link
                        to="/forgotPassword"
                        className="text-blue-600 hover:underline ml-1"
                    >
                        Reset Here
                    </Link>
                </p>

                <p className="text-center text-sm mt-2 text-gray-600">
                    Not registered?
                    <Link
                        to="/signup"
                        className="text-blue-600 hover:underline ml-1"
                    >
                        Create an account
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
