import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/authContext";
import { GameContext } from "../context/gameContext";
import "../index.css";

export default function Lobby() {
    const { user, logout } = useContext(AuthContext);
    const { socket } = useContext(GameContext);
    const navigate = useNavigate();

    const [leaderboard, setLeaderboard] = useState([]);
    const [gameIdInput, setGameIdInput] = useState("");

    // Fetch Leaderboard on load
    useEffect(() => {
        fetch("http://localhost:8000/api/stats/leaderboard")
            .then(res => res.json())
            .then(data => { if (data.success) setLeaderboard(data.leaderboard); });
    }, []);

    // Listen for the Dealer saying "The Game is Starting!"
    useEffect(() => {
        if (!socket) return;
        const handleGameStart = () => {
            navigate(`/newgame/${gameIdInput}`); // The manual requires /newgame/:game_id
        };
        socket.on("game:start", handleGameStart);
        return () => { socket.off("game:start", handleGameStart); };
    }, [socket, navigate, gameIdInput]);

    const handleCreateGame = () => {
        const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        setGameIdInput(newCode);
        // Delete the alert, and instantly teleport them to the room!
        navigate(`/newgame/${newCode}`);
    };




    if (!user) return <div>Please login first.</div>;

    return (
        <div>
            <meta charSet="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>snk Lobby</title>
            <link rel="stylesheet" href="snake.css" />
            <main className="game-page">
                {/* ===== NavBar ===== */}
                <nav className="nav-bar">
                    <span className="nav-brand">SNAKE</span>
                    <div className="nav-links-group">
                        <a href="lobby.html">Lobby</a>
                        <a href="leaderboard.html">Leaderboard</a>
                        <a href="profile.html">Profile</a>
                    </div>
                    <div className="nav-right">
                        <button className="nav-logout">Logout</button>
                    </div>
                </nav>
                <header className="game-header">
                    <h1 className="game-title">SNAKE</h1>
                    <p className="game-subtitle">Lobby</p>
                </header>
                <div className="lobby-panel">
                    <p className="lobby-username">Welcome back, <strong>PlayerOne</strong>!</p>
                    <p className="lobby-status">Your best: 42 pts</p>
                    <p className="lobby-status">Choose a game mode:</p>
                    <div className="lobby-buttons">
                        <button className="join-button">Solo</button>
                        <button className="join-button">vs Bot</button>
                        <button className="join-button join-button--p2">1 v 1</button>
                    </div>
                    <p className="lobby-hint">Player 1: WASD, Player 2: Arrow keys</p>
                </div>
            </main>
        </div>

    );
}
