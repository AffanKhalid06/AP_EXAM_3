CS 300 \- Advanced Programming  
Module 3 Exam  
Spring 2026  
Lahore University of Management Sciences  
School of Science & Engineering  
May 2, 2026CS 300 \- Exam 3 2  
Contents  
1 Guidelines 3  
2 Submission requirements 3  
3 Introduction 3  
4 Getting Started 4  
4.1 4.2 4.3 4.4 Provided Scaffold . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4  
Running the Application . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4  
Local database . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4  
Using the Design Files . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4  
5 Application Flow 4  
5.1 5.2 5.3 5.4 5.5 5.6 5.7 5.8 Root / (Public) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 4  
Login /login (Public) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5  
Register /register (Public) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5  
Leaderboard /leaderboard (Public) . . . . . . . . . . . . . . . . . . . . . . . . . 5  
Lobby /lobby (Protected) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5  
Profile /profile (Protected) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 5  
Game Board /game?mode={mode}(Protected) . . . . . . . . . . . . . . . . . . . . 5  
Authentication & Protected Routes . . . . . . . . . . . . . . . . . . . . . . . . . . 5  
6 Gameplay and Game Modes 6  
6.1 6.2 6.3 6.4 6.5 Core Mechanics . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 6  
Server-Side Game State and the Game Loop . . . . . . . . . . . . . . . . . . . . . 6  
Solo . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7  
Player vs. Bot . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 7  
Two Player (Local 1v1) . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 8  
7 Marks Distribution 9  
Spring 2026 \- Lahore University of Management SciencesCS 300 \- Exam 3 3  
1 Guidelines  
• The exam is due at 3:00 PM. Please note that the deadline is final, and will NOT be  
extended. The LMS access will be enabled at 3:00 PM. You will use the LMS assignments  
tab to submit your exam. Only a 10-minute window will be available to submit your  
exam.  
• 5 minute late submissions will be subject to a 10% penalty. 10-minute late submissions  
will have a 20% penalty. Anything more than that will result in a 0\.  
• The marks distribution can be found in section 7\.  
• Make sure your final code file does not have any syntax errors. Grading will be done via  
vivas.  
• You are allowed to make as many helper functions as you want.  
• No external help of any form, including, but not limited to: electronic devices, cheat  
sheets, is allowed. The only allowed material is the one provided to you.  
• You may ask for blank papers for rough work.  
• Good Luck\!\!  
2 Submission requirements  
You are only required to submit your backend and frontend directories with your solu-  
tion. Do NOT submit the design folder. Make sure to delete the node modules from  
both directories. Kindly make a ZIP archive of your submission, rename it as follows:  
s \<roll number\>.zip, where \<roll number\> gets replaced with your actual roll-number. The  
only acceptable archive format is ZIP. Do NOT submit other formats such as RAR.  
3 Introduction  
In this exam you will build a full-stack, real-time Snake web application from scratch (with  
provided scaffolding). The classic Snake game needs no introduction: a player controls a con-  
tinuously moving snake on a grid, eating food items to grow longer and score points, while  
avoiding collisions with walls, its own body, and other snakes.  
Your implementation will go well beyond a simple single-player game. The finished application  
must support:  
• User accounts: registration, login, and profile management with persistent high-score  
tracking.  
• Three gameplay modes: solo play, player vs. AI bot, and two-player local co-op.  
• A public leaderboard: the top ten players ranked by high score.  
The project spans the full stack: a React frontend with client-side routing, an Express /  
Node.js backend in TypeScript, a file-backed MongoDB-compatible database, and a  
WebSocket server that drives the game in real time.  
Spring 2026 \- Lahore University of Management SciencesCS 300 \- Exam 3 4  
4 Getting Started  
4.1 Provided Scaffold  
You are given three pre-populated directories. Do not run npm install since all dependencies  
are already installed.  
Directory Contents  
frontend/ backend/ design/ Vite \+ React \+ React Router project skeleton. Source files are intentionally  
incomplete; you will fill them in.  
Express \+ TypeScript server skeleton with WebSocket support. Route stubs  
and type definitions are provided.  
Static HTML pages that show the target visual design for every screen, plus a  
global snake.css file containing all shared styles. Use these as a reference to  
build your React components.  
4.2 Running the Application  
Open two terminal windows and start each half of the stack independently:  
1 $ cd backend  
2 $ npm run dev \# runs with nodemon on http://localhost:3001  
1 $ cd frontend  
2 $ npm run dev \# served by Vite on http://localhost:5173  
4.3 Local database  
The backend ships with backend/lib/mongolocal.ts, a lightweight, file-backed database that  
exposes an API very similar to that of MongoDB. All data is persisted to local JSON files;  
no external database installation is required. A complete reference for MongoLocal is available  
in backend/lib/API REFERENCE.md. Read this document before writing any database code; it  
documents all supported query operators, update modifiers, and collection methods.  
4.4 Using the Design Files  
The design/ folder contains one HTML file per page and the shared snake.css. Your task is  
to convert these static pages into live React components that are wired to real backend data.  
The HTML structure and CSS classes should be preserved so that the visual design matches  
the reference. You are not expected to redesign the UI.  
5 Application Flow  
The application consists of several pages connected by client-side routing. Public routes are ac-  
cessible without authentication; protected routes must redirect unauthenticated users to /login.  
Each route is described below.  
5.1 Root / (Public)  
The root path has no content of its own. Its sole purpose is to route the user to the correct start-  
ing page: if a valid session cookie/token is present, the user is redirected to /lobby; otherwise,  
they are redirected to /login. No page is rendered at this route.  
Spring 2026 \- Lahore University of Management SciencesCS 300 \- Exam 3 5  
5.2 Login /login (Public) \[7 marks\]  
Displays a login form with username and password fields. On submission, the credentials  
are sent to the backend. If authentication succeeds, the server sets a session cookie and the  
user is redirected to /lobby. Invalid credentials should display a clear error message without  
clearing the form. If the user is already authenticated, this route should redirect immediately  
to /lobby.  
5.3 Register /register (Public) \[7 marks\]  
Displays a registration form with username and password fields (and optionally a confirm-  
password field for client-side validation). On successful account creation the user is redirected to  
/login. If the username is already taken, or the password does not meet the minimum length  
requirement, an appropriate error must be shown. Like /login, this route should redirect  
already-authenticated users to /lobby.  
5.4 Leaderboard /leaderboard (Public) \[7 marks\]  
Displays the top ten players globally, ranked in descending order by high score. The first,  
second, and third-place entries must be visually distinguished with gold, silver, and bronze  
styling respectively. Each row shows the player’s rank, username, display name (if set), and  
high score. This page is publicly accessible and does not require a login.  
5.5 Lobby /lobby (Protected) \[7 marks\]  
The main landing page after login. Presents the three available game modes (Solo, vs Bot,  
Two Player) as selectable options. Selecting a mode navigates the user to /game with the  
corresponding mode query parameter. A navigation bar must be present on this page (and all  
other protected pages) with a logout action that clears the session and redirects to /login.  
5.6 Profile /profile (Protected) \[7 marks\]  
Displays the authenticated user’s account information: username, display name, and current  
high score. Provides two editable fields: one to update the display name (maximum 30  
characters) and one to set a new password (minimum 6 characters). Changes must be persisted  
to the database. Successful updates should provide visible feedback (e.g. a success message).  
5.7 Game Board /game?mode={mode}(Protected)  
The active game screen. The mode query parameter must be one of solo, bot, or twoPlayer;  
any other value should redirect to /lobby. On load, the frontend establishes a WebSocket  
connection to the backend and initiates the appropriate game session. The board, live scores,  
and a player-status panel are rendered and updated in real time as the server broadcasts state.  
When the game ends, an overlay is shown announcing the winner with a button to return to  
/lobby.  
5.8 Authentication & Protected Routes  
• Use any method for session management at the frontend and the backend.  
• Any route marked protected must only be accessible to an authenticated user. If the  
user is not authenticated, the frontend must redirect them to /login instead of rendering  
the protected page.  
• Protected behaviour should remain consistent across the app: users who are logged in can  
access protected pages, while logged-out users cannot.  
Spring 2026 \- Lahore University of Management SciencesCS 300 \- Exam 3 6  
• Logging out must end the authenticated session so that protected routes become inacces-  
sible again until the user logs back in.  
6 Gameplay and Game Modes  
6.1 Core Mechanics  
All game modes share the following rules:  
• Board: 15 ×15 grid.  
• Scoring: Each food item eaten awards \+10 points. At game end, if the player’s score  
exceeds their stored high score, the high score is updated in the database.  
• Food: Three food items are placed on random empty cells at the start. Each time a food  
item is consumed, one new item is spawned.  
• Collision: A snake dies on contact with a wall (border of the grid), its own body, or  
another snake’s body.  
• Game end: The game ends when Player 1 dies in single player modes, or when both  
players die in 1v1 two player mode.  
6.2 Server-Side Game State and the Game Loop  
The game logic lives entirely on the server. The frontend is responsible only for rendering what  
it is told and forwarding player inputs; it never computes the next game state itself. This  
separation is what makes the multiplayer modes consistent and cheat-resistant.  
Game state. The server maintains an in-memory object for each active game session that  
captures everything needed to describe the current snapshot of the board: the position and  
direction of every snake, the locations of all food items, each player’s score, and which snakes are  
still alive. Note that your server must support concurrent gameplays from different  
users.  
Game loop. When a game session starts, the server kicks off a recurring loop using the  
Typescript function setInterval(callback, delay). On each tick, the server advances the  
game state: moving snakes, checking collisions, consuming food, and then broadcasts the  
full updated state to the connected WebSocket client(s). Experiment with the tick rate that  
works; one example is using 200ms, which will be a bit slow. The loop terminates when the  
game-end condition is reached.  
Player input. Between ticks, the client may send direction-change messages over the Web-  
Socket. The server stores these in a small queue and applies them at the next tick. The  
frontend should capture keyboard events and forward them immediately; it does not need to  
buffer or validate them beyond preventing obvious illegal reversals (i.e., pressing opposite keys  
consecutively).  
Message design. You are free to define your own WebSocket message format (JSON is rec-  
ommended). The table below shows one possible approach to structuring the messages; treat it  
as an example to guide your thinking, not a strict specification you must replicate.  
Example Client → Server message Intent  
{ type: "startGame", mode: "solo" } Start a game session in the given mode.  
{ type: "changeDirection", dir: "UP" } Request a direction change for a snake.  
Example Server → Client message Intent  
{ type: "gameState", state: {...} } Full board snapshot sent every tick.  
Spring 2026 \- Lahore University of Management SciencesCS 300 \- Exam 3 7  
You won’t be awarded any marks for the gameplay if:  
• you don’t manage the state on the server  
• you don’t use WebSockets for pushing the state from frontend to the backend  
6.3 Solo \[35 marks\]  
The player controls a single snake on an otherwise empty board.  
• Send a start message over the WebSocket to initiate the solo session.  
• The snake is controlled with the WASD keys.  
• The game ends when the snake collides with a wall or itself.  
• Display the current score live during play.  
• On game over, show the result overlay and persist the high score if beaten.  
Handling keyboard input  
To react to keyboard controls at the frontend, attach an event listener for the keydown event  
and read the pressed key from the event object. For example, the key name is available as  
event.key, which can then be used to distinguish inputs such as "w", "a", "s", "d", or the  
arrow keys (named "UP", "DOWN" etc.). In order to add and remove event listeners, use the  
functions window.addEventListener() and window.removeEventListener() respectively.  
6.4 Player vs. Bot \[20 marks\]  
The human player’s snake competes against an AI-controlled snake that navigates toward the  
nearest food using Breadth-First Search.  
• Send a start message over the WebSocket to initiate the bot session.  
• The human snake is controlled with the arrow keys / WASD.  
• The bot snake is driven entirely server-side each tick.  
• The game ends when either snake is eliminated. The surviving snake (or the snake with  
the higher score if both die simultaneously) is the winner.  
• Bot behaviour:  
1\. Run BFS from the bot’s head to locate the shortest path to the nearest food item.  
2\. Move one step along that path.  
3\. If no path exists (board is blocked), fall back to a random valid move that does not  
cause an immediate self-collision or wall collision.  
BFS Refresher and Implementation Hint  
Breadth-First Search (BFS) is a graph traversal algorithm that explores all nodes at distance d  
before any node at distance d \+1. On the snake game grid, each cell is a node and its up-to-four  
orthogonal neighbours are its edges. Because every edge has the same cost (one step), BFS is  
guaranteed to find the shortest path between two cells.  
Key properties relevant to this task:  
• BFS visits cells in FIFO order using a queue.  
• A visited set prevents re-examining the same cell.  
• Cells occupied by any snake segment (except the tail, which will vacate on the next tick)  
should be treated as obstacles.  
• To reconstruct the path after BFS terminates, store a parent mapping from each visited  
cell back to the cell from which it was first reached.  
Spring 2026 \- Lahore University of Management SciencesCS 300 \- Exam 3 8  
Algorithm 1 BFS Shortest Path on a Grid  
Require: Grid G, start cell s, target cell t  
Ensure: Shortest path from s to t, or null if none exists  
1: Q ←empty queue  
2: visited ←{s}  
3: parent\[s\] ←null  
4: Q.Enqueue(s)  
5: while Q is not empty do  
6: u ←Q.Dequeue()  
7: if u \= t then  
8: return ReconstructPath(parent, s, t)  
9: end if  
10: for all neighbour v of u in G do  
11: if v / ∈visited and v is not an obstacle then  
12: visited ←visited ∪{v}  
13: parent\[v\] ←u  
14: Q.Enqueue(v)  
15: end if  
16: end for  
17: end while  
18: return null 19: function ReconstructPath(parent, s, t)  
20: path ←⟨⟩  
21: u ←t  
22: while u ̸\= null do  
23: prepend u to path  
24: u ←parent\[u\]  
25: end while  
26: return path 27: end function  
▷ No path exists  
▷ path\[1\] is the next cell to move to  
Implementation note. You only need the first step of the returned path (i.e. path\[1\])  
to decide the bot’s next move. Re-run BFS every tick so the bot reacts to changes in the  
board (food consumed, snake bodies moved).  
6.5 Two Player (Local 1v1) \[10 marks\]  
Two human players compete on the same board using the same browser window.  
• Send a start message over the WebSocket to initiate the two-player session.  
• Player 1 uses WASD.  
• Player 2 uses the arrow keys.  
• Both snakes can start in any arbitrary position.  
• Display a live status panel showing each player’s alive/dead status and score, colour-coded  
to match their snake.  
• The game ends when one or both snakes are eliminated.  
Spring 2026 \- Lahore University of Management SciencesCS 300 \- Exam 3 9  
7 Marks Distribution  
Component Marks  
Login page (form, API call, session management, redirect) 7  
Registration page (form, validation, API call, redirect) 7  
Profile page (display info, update name/password, show high score) 7  
Leaderboard page (top 10, gold/silver/bronze styling) 7  
Lobby / mode selection 7  
Solo game (WebSocket, game loop rendering, scoring, high-score persistence) Player vs. Bot (BFS bot AI, competition logic, winner detection) Two-Player local 1v1 (dual controls, inter-snake collision, status panel) 35  
20  
10  
Total 100  
Good luck\!  
Spring 2026 \- Lahore University of Management Sciences

