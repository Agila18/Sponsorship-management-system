'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Home, Trophy, Search } from 'lucide-react';
import Button from '@/components/Button';

export default function NotFound() {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-50 via-white to-primary-50 overflow-hidden relative">

            {/* Background Decorative Elements */}
            <div className="absolute top-20 left-20 w-64 h-64 bg-primary-200/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent-200/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="text-center z-10 p-8 glass-card max-w-lg w-full mx-4 shadow-2xl shadow-primary-500/10 border-white/50"
            >
                <div className="relative h-40 mb-2 flex justify-center items-center">
                    {/* 404 Text */}
                    <h1 className="text-[150px] font-black leading-none bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent-600 opacity-20 select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        404
                    </h1>

                    {/* Floating Icons */}
                    <motion.div
                        animate={{ y: [-10, 10, -10], rotate: [0, 5, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="relative z-10"
                    >
                        <Trophy className="w-24 h-24 text-primary-500 drop-shadow-lg" />
                    </motion.div>
                    <motion.div
                        animate={{ x: [-20, 20, -20], y: [5, -5, 5] }}
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="absolute top-0 right-10 z-0 opacity-50"
                    >
                        <Search className="w-12 h-12 text-accent-400" />
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <h2 className="text-3xl font-bold text-neutral-900 mb-3">Penalty Kick!</h2>
                    <p className="text-neutral-600 mb-8 text-lg">
                        Looks like you've wandered off the pitch. <br />
                        We couldn't find the page you were looking for.
                    </p>

                    <Link href="/">
                        <Button variant="primary" size="lg" icon={Home} className="shadow-lg shadow-primary-500/20">
                            Return to Dashboard
                        </Button>
                    </Link>
                </motion.div>

            </motion.div>

            <div className="absolute bottom-8 text-neutral-400 text-sm">
                SponsorSync © 2024
            </div>
        </div>
    );
}
