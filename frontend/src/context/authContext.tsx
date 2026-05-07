import { createContext, useState, useEffect, type ReactNode } from 'react';

export interface User {
    _id: string;
    username: string;
    score: number;
    totalPlayed: number; 
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (userData: User, tokenString: string) => void;
    logout: () => void;
    loading: boolean;
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    token: null,
    login: () => {},
    logout: () => {},
    loading: true,
});

export const AuthProvider = ({ children }: {children: ReactNode}) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const getCookieToken = () => {
        const match = document.cookie.match(new RegExp('(^| )token=([^;]+)'));
        return match ? match[2] : null;
    };


    useEffect(() => {
        
        const savedToken = getCookieToken(); 
        
        if (savedToken) {
            fetch(`http://localhost:8000/api/auth/profile/${savedToken}`, {
                method: 'GET'
            })
            .then(res => {
                if (!res.ok) throw new Error("User not found");
                return res.json();
            })
            .then(data => {
                
                setUser(data.user);
                setToken(savedToken);
                setLoading(false); // We are done loading
            })
            .catch(() => {
                document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                setLoading(false);
            });
            

        } else {
            //no cookie found. They are logged out.
            setLoading(false);
        }
    }, []);

    //Runs when the user clicks the "Login" button successfully
    const login = (userData: User, tokenString: string) => {
        setUser(userData);
        setToken(tokenString);
        
        // expire after 1 day
        document.cookie = `token=${tokenString}; path=/; max-age=86400`; 
    };

    //Runs when the user clicks "Logout"
    const logout = () => {
        setUser(null);
        setToken(null);
        // overwrite the cookie with an expiration date in the past (1970) to instantly delete it.
        document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    };

    //Wrap all child components (the whole app) in this Provider, giving them access to the memory
    return (
        <AuthContext.Provider value={{ user, token, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
