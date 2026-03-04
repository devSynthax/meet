"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault(); // prevents page reload

        if (username && password) {
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("username", username);
            router.push("/");
        }
    };

    return (
        <form
            onSubmit={handleLogin}
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: "100vh",
            }}
        >
            <h1 style={{ marginBottom: "20px" }}>Login</h1>

            <input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ padding: 10, marginBottom: 10, width: 300 }}
            />

            <input
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ padding: 10, marginBottom: 20, width: 300 }}
            />

            <button type="submit" style={{ padding: 10, width: 300 }}>
                Login
            </button>
        </form>
    );
}