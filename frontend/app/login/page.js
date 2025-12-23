'use client';
import { useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import { validateEmail } from '@/utils/validation';

export default function LoginPage() {
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please enter both email and password');
            return;
        }

        if (!validateEmail(email)) {
            setError('Please enter a valid email');
            return;
        }

        setLoading(true);
        await login(email, password); // AuthContext handles success redirect/toasts
        setLoading(false);
    };

    return (
        <div className="min-h-screen w-full flex bg-white overflow-hidden">

            {/* Left Side - Marketing/Visuals */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-primary-600 to-primary-900 p-12 text-white relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500 opacity-20 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>

                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
                            <LayoutDashboard className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">SponsorSync</span>
                    </div>
                    <h1 className="text-5xl font-bold leading-tight mb-6">
                        Manage Sponsorships <br /> <span className="text-accent-300">Like a Pro.</span>
                    </h1>
                    <p className="text-primary-100 text-lg max-w-md">
                        Track contracts, manage active matches, and analyze revenue streams all in one premium dashboard.
                    </p>
                </div>

                <div className="relative z-10">
                    <div className="glass-card bg-white/10 border-white/20 p-6 backdrop-blur-md max-w-sm">
                        <div className="flex gap-4 items-center mb-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-400 to-accent-600 flex items-center justify-center font-bold text-lg">
                                JD
                            </div>
                            <div>
                                <p className="font-semibold">John Doe</p>
                                <p className="text-xs text-primary-200">Marketing Director, Nike</p>
                            </div>
                        </div>
                        <p className="text-sm italic text-primary-100">
                            "SponsorSync revolutionized how we handle our sports partnerships. The insights are invaluable!"
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-neutral-50 relative">
                <div className="max-w-md w-full">
                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-2">Welcome Back</h2>
                        <p className="text-neutral-500">Please enter your details to sign in.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="input-label">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.com"
                                    className="input-premium pl-12"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="input-label">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="input-premium pl-12"
                                />
                            </div>
                            <div className="text-right mt-2">
                                <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Forgot password?</a>
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-danger-50 text-danger-600 p-3 rounded-lg text-sm text-center font-medium"
                            >
                                {error}
                            </motion.div>
                        )}

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            size="lg"
                            loading={loading}
                            icon={!loading && LogIn}
                        >
                            Sign in
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-neutral-500">
                        Don't have an account?{' '}
                        <Link href="/register" className="font-bold text-primary-600 hover:text-primary-700 flex items-center justify-center gap-1 inline-flex transition-colors">
                            Create free account <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Mobile Footer branding */}
                <div className="absolute bottom-6 left-0 right-0 text-center text-xs text-neutral-400 lg:hidden">
                    SponsorSync © 2024
                </div>
            </div>
        </div>
    );
}
