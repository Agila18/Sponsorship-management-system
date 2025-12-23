'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    Menu, X, Trophy, Users, FileText, CreditCard,
    BarChart, Home, LogOut, User as UserIcon, LogIn
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import Button from './Button';

export default function Navbar() {
    const { user, logout, isAuthenticated } = useAuth();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const pathname = usePathname();

    const navigation = [
        { name: 'Dashboard', href: '/', icon: Home },
        { name: 'Sponsors', href: '/sponsors/list', icon: Users },
        { name: 'Matches', href: '/matches/list', icon: Trophy },
        { name: 'Contracts', href: '/contracts/list', icon: FileText },
        { name: 'Payments', href: '/payments/history', icon: CreditCard },
        { name: 'Reports', href: '/reports', icon: BarChart },
    ];

    const isActive = (href) => {
        if (href === '/') return pathname === '/';
        return pathname.startsWith(href);
    };

    return (
        <>
            {/* Desktop Navbar */}
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className="fixed top-0 left-0 right-0 z-40 glass-card border-b border-white/20 shadow-lg"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <motion.div
                                whileHover={{ rotate: 360, scale: 1.1 }}
                                transition={{ duration: 0.5 }}
                                className="p-2 rounded-xl bg-gradient-to-br from-primary-600 to-accent-600 shadow-glow"
                            >
                                <Trophy className="w-6 h-6 text-white" />
                            </motion.div>
                            <span className="text-xl font-bold gradient-text hidden sm:block">
                                SponsorSync
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-1">
                            {navigation.map((item) => {
                                const Icon = item.icon;
                                const active = isActive(item.href);

                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`
                      relative px-4 py-2 rounded-xl
                      flex items-center gap-2
                      font-medium transition-all duration-200
                      ${active
                                                ? 'text-primary-600 bg-primary-50'
                                                : 'text-neutral-600 hover:text-primary-600 hover:bg-neutral-50'
                                            }
                    `}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span>{item.name}</span>

                                        {/* Active indicator */}
                                        {active && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 bg-primary-100 rounded-xl -z-10"
                                                transition={{ type: 'spring', duration: 0.5 }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* User Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            {isAuthenticated ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                                        className="flex items-center gap-3 hover:bg-neutral-50 px-3 py-2 rounded-xl transition-colors"
                                    >
                                        <div className="flex flex-col items-end">
                                            <span className="text-sm font-semibold text-neutral-900">{user?.name}</span>
                                            <span className="text-xs text-neutral-500 capitalize">{user?.role}</span>
                                        </div>
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-400 to-primary-500 flex items-center justify-center text-white font-bold shadow-md">
                                            {user?.name?.charAt(0) || 'U'}
                                        </div>
                                    </button>

                                    {/* Dropdown */}
                                    <AnimatePresence>
                                        {userMenuOpen && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-neutral-100 py-1"
                                                onMouseLeave={() => setUserMenuOpen(false)}
                                            >
                                                <div className="px-4 py-3 border-b border-neutral-100">
                                                    <p className="text-sm text-neutral-500">Signed in as</p>
                                                    <p className="text-sm font-bold text-neutral-900 truncate">{user?.email}</p>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        logout();
                                                        setUserMenuOpen(false);
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm text-danger-600 hover:bg-danger-50 flex items-center gap-2"
                                                >
                                                    <LogOut className="w-4 h-4" />
                                                    Sign out
                                                </button>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link href="/login">
                                        <Button variant="ghost" size="sm">Log in</Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button variant="primary" size="sm">Get Started</Button>
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden p-2 rounded-xl hover:bg-neutral-100 transition-colors"
                        >
                            {mobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
                        />

                        {/* Mobile Navigation */}
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 z-40 w-72 glass-dark p-6 md:hidden overflow-y-auto flex flex-col"
                        >
                            {/* Close button */}
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="absolute top-4 right-4 p-2 rounded-xl hover:bg-white/10 text-white"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            {/* Logo */}
                            <div className="flex items-center gap-3 mb-8 pt-2">
                                <div className="p-2 rounded-xl bg-gradient-to-br from-primary-600 to-accent-600">
                                    <Trophy className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-xl font-bold text-white">
                                    SponsorSync
                                </span>
                            </div>

                            {/* Navigation Links */}
                            <nav className="space-y-2 flex-1">
                                {navigation.map((item) => {
                                    const Icon = item.icon;
                                    const active = isActive(item.href);

                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className={`
                        flex items-center gap-3 px-4 py-3 rounded-xl
                        font-medium transition-all duration-200
                        ${active
                                                    ? 'bg-white/20 text-white'
                                                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                                                }
                      `}
                                        >
                                            <Icon className="w-5 h-5" />
                                            <span>{item.name}</span>
                                        </Link>
                                    );
                                })}
                            </nav>

                            {/* Mobile User Actions */}
                            <div className="mt-8 pt-6 border-t border-white/10">
                                {isAuthenticated ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 px-2">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-400 to-primary-500 flex items-center justify-center text-white font-bold shadow-md">
                                                {user?.name?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold">{user?.name}</p>
                                                <p className="text-white/50 text-xs">{user?.email}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                logout();
                                                setMobileMenuOpen(false);
                                            }}
                                            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-danger-300 hover:bg-white/5 hover:text-danger-200 transition-colors"
                                        >
                                            <LogOut className="w-5 h-5" />
                                            Sign Out
                                        </button>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-3">
                                        <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                                            <button className="w-full py-3 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors">
                                                Log In
                                            </button>
                                        </Link>
                                        <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                                            <button className="w-full py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-500 transition-colors">
                                                Sign Up
                                            </button>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Spacer to prevent content from going under navbar */}
            <div className="h-16" />
        </>
    );
}
