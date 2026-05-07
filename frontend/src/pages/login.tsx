import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext"
// import { GameContext } from "../context/gameContext";
import "../index.css";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const { login } = useContext(AuthContext);


    const navigate = useNavigate();


    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault(); // Stop the page from refreshing!
        setErrorMsg("");

        try {

            const response = await fetch("http://localhost:8000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.ok) {
                //Run the Context login function which saves the cookie
                login(data.user, data.user.username);
                //Redirect them to the /Lobby
                navigate("/lobby");
            } else {
                // The password was wrong, or user doesn't exist
                setErrorMsg(data.message);
            }
        } catch (err) {
            setErrorMsg("Server crashed. Make sure your backend is running!");
        }
    };

    return (
        <div>
        <main className="game-page">
            <header className="game-header">
                <h1 className="game-title">SNAKE</h1>
                <p className="game-subtitle">Sign in to play</p>
            </header>
            <form className="join-form" onSubmit={handleLogin}>
            {/* Show a red error box if they typed the wrong password */}
            {errorMsg && <div style={{color: 'red', marginBottom: '15px'}}>{errorMsg}</div>}
            {/* <p class="form-error">Invalid username or password</p> */}
            <input className="join-input" 
            type="text"  id="username" placeholder="Username" required
                                minLength={2}
                                maxLength={20}
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}/>
            <input className="join-input" type="password" placeholder="Password" required
                                minLength={6}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}/>
            <button className="join-button" type="submit">Sign In</button>
            <p className="form-footer">
                No account? <a href="register.html">Register</a>
            </p>
        </form>
        </main >
        </div>
    )
}
