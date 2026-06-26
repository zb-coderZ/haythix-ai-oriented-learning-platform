import React, { createContext, ReactNode, useContext, useState } from 'react';

interface UserContextType {
    email: string;
    password: string;
    setUserData: (email: string, password: string) => void;
    clearUserData: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const setUserData = (userEmail: string, userPassword: string) => {
        setEmail(userEmail);
        setPassword(userPassword);
    };

    const clearUserData = () => {
        setEmail('');
        setPassword('');
    };

    return (
        <UserContext.Provider value={{ email, password, setUserData, clearUserData }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
