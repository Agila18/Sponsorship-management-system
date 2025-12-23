'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/context/ToastContext';
import { api } from '@/services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const router = useRouter();
    const { showSuccess, showError } = useToast();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for existing token/user on mount
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        try {
            // Real API: const { user, token } = await api.login({ email, password });

            // Simulation:
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (email === 'fail@test.com') {
                throw new Error('Invalid credentials');
            }

            const dummyUser = {
                id: 1,
                name: 'Admin User',
                email: email,
                role: 'admin',
                avatar: null
            };

            setUser(dummyUser);
            localStorage.setItem('user', JSON.stringify(dummyUser));
            // localStorage.setItem('token', 'dummy-jwt-token');

            showSuccess(`Welcome back, ${dummyUser.name}!`);
            router.push('/');
        } catch (error) {
            showError(error.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        setLoading(true);
        try {
            // Real API: await api.register(userData);
            await new Promise(resolve => setTimeout(resolve, 1500));

            showSuccess('Account created! Please login.');
            router.push('/login');
        } catch (error) {
            showError(error.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        // localStorage.removeItem('token');
        showSuccess('Logged out successfully');
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
