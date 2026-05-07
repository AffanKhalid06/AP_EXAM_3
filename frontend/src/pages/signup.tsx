import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import "../index.css";

export default function Signup() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMsg("");

        try {
            // Send the registration package to the Backend
            const response = await fetch("http://localhost:8000/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.ok) {
                // SUCCESS! They are registered. Automatically log them in.
                login(data.user, data.user.username);
                navigate("/lobby");
            } else {
                setErrorMsg(data.message); // e.g., "Username taken"
            }
        } catch (err) {
            setErrorMsg("Server crashed or is offline!");
        }
    };

    return (
        <div>
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>snk - Register</title>
            <link rel="stylesheet" href="snake.css" />
            <main className="game-page">
                <header className="game-header">
                    <h1 className="game-title">SNAKE</h1>
                    <p className="game-subtitle">Create account</p>
                </header>
                <form className="join-form" onSubmit={handleSignup}>
                    {errorMsg && <div style={{color: 'red', marginBottom: '15px'}}>{errorMsg}</div>}
                    {/* <p class="form-error">Username already taken</p> */}
                    <input className="join-input" type="text" placeholder="Username" />
                    <input className="join-input" type="text" placeholder="Display name (optional)" maxLength={30} />
                    <input className="join-input" type="password" placeholder="Password" />
                    <button className="join-button" type="submit">Register</button>
                    <p className="form-footer">
                        Have an account? <a href="login.html">Sign in</a>
                    </p>
                </form>
            </main>
        </div>

    )
}