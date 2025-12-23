'use client';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp } from 'lucide-react';

export default function DashboardHero({ userName = 'Admin' }) {
    return (
        <div className="relative overflow-hidden rounded-3xl mb-8">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-accent-600 to-pink-600" />

            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }} />
            </div>

            {/* Content */}
            <div className="relative px-8 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Welcome badge */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-4"
                    >
                        <Sparkles className="w-4 h-4 text-white" />
                        <span className="text-sm font-semibold text-white">
                            Welcome back!
                        </span>
                    </motion.div>

                    {/* Main heading */}
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                        Hello, {userName}! 👋
                    </h1>

                    <p className="text-lg text-white/90 max-w-2xl">
                        Here's what's happening with your sponsorships today.
                        Track performance, manage contracts, and grow your partnerships.
                    </p>

                    {/* Floating stats */}
                    <div className="flex flex-wrap gap-6 mt-8">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="px-6 py-3 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30"
                        >
                            <div className="flex items-center gap-3">
                                <TrendingUp className="w-5 h-5 text-white" />
                                <div>
                                    <p className="text-xs text-white/80">Revenue Growth</p>
                                    <p className="text-lg font-bold text-white">+23.5%</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="px-6 py-3 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30"
                        >
                            <div className="flex items-center gap-3">
                                <Sparkles className="w-5 h-5 text-white" />
                                <div>
                                    <p className="text-xs text-white/80">Active Deals</p>
                                    <p className="text-lg font-bold text-white">12</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>
    );
}
