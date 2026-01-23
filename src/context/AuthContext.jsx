import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [theme, setThemeState] = useState('glass');

    useEffect(() => {
        const savedUser = localStorage.getItem('cvs_user');
        const savedTheme = localStorage.getItem('cvs_theme');

        if (savedUser) {
            setUser(JSON.parse(savedUser));
            setIsAuthenticated(true);
        } else {
            // Set default user as requested
            const defaultUser = {
                id: '1',
                name: 'Puneet Kushwaha',
                email: 'puneetkushwaha9452@gmail.com',
                role: 'HR'
            };
            setUser(defaultUser);
            setIsAuthenticated(true);
            localStorage.setItem('cvs_user', JSON.stringify(defaultUser));
        }

        if (savedTheme) {
            setThemeState(savedTheme);
            document.documentElement.setAttribute('data-theme', savedTheme);
            if (savedTheme === 'dark') document.documentElement.classList.add('dark');
            else document.documentElement.classList.remove('dark');
        } else {
            // Default to glass (Amethyst Purple)
            setThemeState('glass');
            document.documentElement.setAttribute('data-theme', 'glass');
            document.documentElement.classList.remove('dark');
        }
    }, []);

    const setTheme = (newTheme) => {
        setThemeState(newTheme);
        localStorage.setItem('cvs_theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
        if (newTheme === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    };

    const login = (email, role, name) => {
        const userData = { id: Math.random().toString(36).substr(2, 9), name, email, role };
        setUser(userData);
        setIsAuthenticated(true);
        localStorage.setItem('cvs_user', JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('cvs_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated, theme, setTheme }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
