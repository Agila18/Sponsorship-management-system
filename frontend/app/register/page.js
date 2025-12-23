'use client';
import { useState } from 'react';
import Link from 'next/link';
import { LayoutDashboard, Mail, Lock, User, CheckCircle, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import { validateEmail, validateForm } from '@/utils/validation';

export default function RegisterPage() {
    const { register } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.name || !formData.email || !formData.password) {
            setError('All fields are required');
            return;
        }

        if (!validateEmail(formData.email)) {
            setError('Please enter a valid email');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        await register(formData);
        setLoading(false);
    };

    return (
        <div className="min-h-screen w-full flex bg-white overflow-hidden">

            {/* Left Side - Marketing */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 p-12 text-white relative">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-10 h-10 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center">
                            <LayoutDashboard className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">SponsorSync</span>
                    </div>
                    <h1 className="text-5xl font-bold leading-tight mb-8">
                        Join the Future of <br /> <span className="text-success-400">Sports Management.</span>
                    </h1>

                    <div className="space-y-6">
                        {[
                            'Unlimited Sponsor Tracking',
                            'Contract Expiration Alerts',
                            'Revenue Analytics Dashboard',
                            'Match Scheduling Tools'
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full bg-success-500/20 flex items-center justify-center">
                                    <CheckCircle className="w-4 h-4 text-success-400" />
                                </div>
                                <span className="text-lg text-neutral-300">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-neutral-400 text-sm">
                    Trusted by 500+ sports organizations worldwide.
                </div>
            </div>

            {/* Right Side - Register Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-neutral-50 relative">
                <div className="max-w-md w-full">
                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-neutral-900 mb-2">Create Account</h2>
                        <p className="text-neutral-500">Get started with your free 14-day trial.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="input-label">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    className="input-premium pl-12"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="input-label">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="name@company.com"
                                    className="input-premium pl-12"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="input-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••"
                                    className="input-premium"
                                />
                            </div>
                            <div>
                                <label className="input-label">Confirm</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    placeholder="••••••"
                                    className="input-premium"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-danger-50 text-danger-600 p-3 rounded-lg text-sm text-center font-medium">
                                {error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            size="lg"
                            loading={loading}
                        >
                            Create Account
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-neutral-500">
                        Already have an account?{' '}
                        <Link href="/login" className="font-bold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1">
                            Sign in instead <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                <div className="absolute bottom-6 left-0 right-0 text-center text-xs text-neutral-400 lg:hidden">
                    SponsorSync © 2024
                </div>
            </div>
        </div>
    );
}
