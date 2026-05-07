/**
 * Starting boilerplate. Feel free to modify as needed.
 */


import { app } from "./app";
import { createServer } from 'http';
import { Server } from 'socket.io';
import { MongoClient, ObjectId } from './lib/mongolocal';

// ─── Express / HTTP ───────────────────────────────────────────────────────────

// expoconst app = express();
// app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
// app.use(express.json());

export function connectDb() {
  try{
    const client = new MongoClient('local://exam', './data');
    client.connect().then(() => console.log("Connected to mongoLocal")).catch((err) => console.error("MongoDB connection error:", err));
    return client;
  }
  catch(error){console.log("Cant connect to db")};
  
}

connectDb();

const httpServer = createServer(app);
const PORT = 3001;

// ─── Socket.IO Server ─────────────────────────────────────────────────────────

const io = new Server(httpServer);


io.on('connection', (socket) => {
  console.log('[io] Client connected');
  socket.on('disconnect', () => console.log('[io] Client disconnected'));
});


// ─── Start ────────────────────────────────────────────────────────────────────

httpServer.listen(PORT, () => {
  console.log(`[server] HTTP + WS on http://localhost:${PORT}`);
});
