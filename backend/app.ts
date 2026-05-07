import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes" //import the router for auth
// import gameRoutes from "./routes/gameRoutes" //import the router for game
// import statsRoutes from "./routes/statsRoutes"

export const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());


app.use("/api/auth", authRoutes);

// app.use("/api/games", gameRoutes); 

// app.use("/api/stats", statsRoutes);//take me to the leaderboard router(receptionist) this req only has one function in statsController so router will send this to statsController any ways


app.use((req,res) => {
    res.status(404).json({success:false, message: "Route not found"})
});