import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/auth.css";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState("");

    const { email, password } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (data.token) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));
                window.location.href = "/dashboard";

                setMessageType("success");
            } else {
                setMessage(data.message || "Login failed");
                setMessageType("error");
            }
        } catch (error) {
            setMessage("Server error");
            setMessageType("error");
        }
    };

    return (
        <div className="auth-container">
            <h2>Login</h2>
            <p>Access your Campus EventHub account</p>

            {message && <div className={`message ${messageType}`}>{message}</div>}

            <form onSubmit={onSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={onChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={onChange}
                    required
                />

                <button type="submit">Login</button>
            </form>

            <div className="auth-link">
                Don’t have an account? <Link to="/register">Sign Up</Link>
            </div>
        </div>
    );
};

export default Login;
