import { createContext, useContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { login as loginService, register as registerService, logout as logoutService, getCurrentUser } from '../services/authService';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is already logged in
        const currentUser = getCurrentUser();
        if (currentUser) {
            setUser(currentUser);
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const { user: loggedInUser } = await loginService(email, password);
            setUser(loggedInUser);
            return loggedInUser;
        } catch (error) {
            throw error;
        }
    };

    const register = async (userData) => {
        try {
            const { user: registeredUser } = await registerService(userData);
            setUser(registeredUser);
            return registeredUser;
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        logoutService();
        setUser(null);
    };

    const isAdmin = () => {
        return user?.role === 'admin';
    };

    const isStudent = () => {
        return user?.role === 'student';
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin,
        isStudent
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

AuthProvider.propTypes = {
    children: PropTypes.node.isRequired
};

export default AuthContext;
