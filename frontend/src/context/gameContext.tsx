import { createContext, useState, useEffect, useContext } from 'react';
import { io, Socket } from 'socket.io-client';
import { AuthContext } from './authContext';

// performServerHandshake, food , direction, initialdirection
export type Cordinate= {x:number, y:number}


export interface GameState {
    snake:Cordinate[];
    food:Cordinate;
    direction: {x:number , y:number }
    game_id: string;
    players: {
        user_id: string;
        username: string;
        rank: number;
    }[];//can be a single player or 2
    state: 'playing' | 'gameOver' ;
}

const BOARD_SIZE = 15


//The Blueprint for our Context
interface GameContextType {
    socket: Socket | null;
    gameState: GameState | null;
    
}

//Create the Context
export const GameContext = createContext<GameContextType>({
    socket: null,
    gameState: null,
    
});

//The Provider Component
export const GameProvider = ({ children }) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [gameState, setGameState] = useState<GameState | null>(null);
    
    
    // We need to know who is logged in so the socket knows who we are!
    const { user } = useContext(AuthContext);

    // When this Provider loads, instantly connect to the Socket Server
    useEffect(() => {
        const newSocket = io('http://localhost:8000'); 
        setSocket(newSocket);

        newSocket.on('game:state', (newState: GameState) => {
            setGameState(newState);
        });

    

        // Clean up the phone line if the user closes the tab
        return () => {
            newSocket.disconnect();
        };
    }, []);


    return (
        <GameContext.Provider value={{ 
            socket, gameState
        }}>
            {children}
        </GameContext.Provider>
    );
};
