import api from './api';

// Login user
export const login = async (email, password) => {
    try {
        // In a real app, this would be a POST to /auth/login
        // For JSON-Server, fetch all users and verify client-side
        // NOTE: api.js has a response interceptor that returns response.data automatically
        // So the response IS the array directly
        const users = await api.get('/users');

        console.log('Users from API:', users);
        console.log('Is array?', Array.isArray(users));
        console.log('Number of users:', users.length);

        const user = users.find(u => u.email === email && u.password === password);

        console.log('Found user:', user);

        if (!user) {
            throw new Error('Invalid email or password');
        }

        // Store user data and token (simulated)
        const token = btoa(`${user.id}:${user.email}:${Date.now()}`);
        console.log('Saving user to localStorage:', user);
        console.log('User role:', user.role);
        localStorage.setItem('eduquest_token', token);
        localStorage.setItem('eduquest_user', JSON.stringify(user));

        return { user, token };
    } catch (error) {
        console.error('Login error:', error);
        throw error;
    }
};

// Register new user
export const register = async (userData) => {
    try {
        console.log('Registering user:', userData.email);
        // Fetch all users to check if email exists
        const users = await api.get('/users');
        console.log('Existing users count:', users.length);

        const existingUser = users.find(u => u.email === userData.email);
        console.log('Existing user found:', existingUser);

        if (existingUser) {
            console.log('Throwing duplicate error');
            throw new Error('User with this email already exists');
        }

        // Create new user
        const newUser = {
            ...userData,
            enrolledCourses: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        console.log('Creating new user:', newUser);
        const user = await api.post('/users', newUser);
        console.log('User created:', user);

        // Auto-login after registration
        const token = btoa(`${user.id}:${user.email}:${Date.now()}`);
        localStorage.setItem('eduquest_token', token);
        localStorage.setItem('eduquest_user', JSON.stringify(user));

        return { user, token };
    } catch (error) {
        console.error('Registration error:', error);
        throw error;
    }
};

// Logout user
export const logout = () => {
    localStorage.removeItem('eduquest_token');
    localStorage.removeItem('eduquest_user');
};

// Get current user from localStorage
export const getCurrentUser = () => {
    const userStr = localStorage.getItem('eduquest_user');
    if (!userStr) return null;

    try {
        return JSON.parse(userStr);
    } catch (error) {
        console.error('Error parsing user data:', error);
        return null;
    }
};

// Check if user is authenticated
export const isAuthenticated = () => {
    return !!localStorage.getItem('eduquest_token');
};

// Get auth token
export const getToken = () => {
    return localStorage.getItem('eduquest_token');
};
