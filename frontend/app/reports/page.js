'use client';
import { useState, useEffect } from 'react';
import {
    BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';
import { Download, FileText, TrendingUp, Users, Calendar, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import { useToast } from '@/context/ToastContext';
import { ProfileImage } from '@/components/ImagePlaceholder';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function ReportsPage() {
    const { showSuccess } = useToast();
    const [loading, setLoading] = useState(true);

    // Mock Data
    const revenueData = [
        { name: 'Jan', revenue: 40000 },
        { name: 'Feb', revenue: 30000 },
        { name: 'Mar', revenue: 55000 },
        { name: 'Apr', revenue: 45000 },
        { name: 'May', revenue: 65000 },
        { name: 'Jun', revenue: 80000 },
    ];

    const distributionData = [
        { name: 'Platinum', value: 4 },
        { name: 'Gold', value: 8 },
        { name: 'Silver', value: 12 },
        { name: 'Bronze', value: 15 },
    ];

    const COLORS = ['#7c3aed', '#db2777', '#0ea5e9', '#64748b']; // Primary, Accent, Info, Neutral

    const topSponsors = [
        { id: 1, name: 'Nike', revenue: '$150,000', contracts: 3 },
        { id: 2, name: 'Adidas', revenue: '$120,000', contracts: 2 },
        { id: 3, name: 'Emirates', revenue: '$95,000', contracts: 1 },
        { id: 4, name: 'Red Bull', revenue: '$80,000', contracts: 2 },
    ];

    const expiringContracts = [
        { id: 1, title: 'Stadium Rights', sponsor: 'Emirates', daysLeft: 5, amount: '$50,000' },
        { id: 2, title: 'Jersey Front', sponsor: 'Rakuten', daysLeft: 12, amount: '$35,000' },
        { id: 3, title: 'Training Kit', sponsor: 'Puma', daysLeft: 25, amount: '$15,000' },
    ];

    useEffect(() => {
        // Simulate loading
        setTimeout(() => setLoading(false), 1500);
    }, []);

    const handleExport = (type) => {
        showSuccess(`Exporting report as ${type}...`);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-100px)]">
                <LoadingSpinner size="lg" text="Generating insights..." />
            </div>
        );
    }

    return (
        <div className="section-container">
            <div className="page-header">
                <div>
                    <h1 className="text-4xl font-bold text-neutral-900 mb-2">Analytics & Reports</h1>
                    <p className="text-neutral-600">Deep dive into your sponsorship performance</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" icon={FileText} onClick={() => handleExport('PDF')}>PDF</Button>
                    <Button variant="outline" size="sm" icon={Download} onClick={() => handleExport('Excel')}>Excel</Button>
                    <Button variant="outline" size="sm" icon={Download} onClick={() => handleExport('CSV')}>CSV</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                {/* Revenue Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-6 lg:col-span-2"
                >
                    <h3 className="text-lg font-bold text-neutral-900 mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-success-600" />
                        Revenue Trend (Last 6 Months)
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="url(#colorIncome)"
                                    strokeWidth={4}
                                    dot={{ r: 4, fill: '#7c3aed', strokeWidth: 2, stroke: '#fff' }}
                                    activeDot={{ r: 6 }}
                                />
                                <defs>
                                    <linearGradient id="colorIncome" x1="0" y1="0" x2="1" y2="0">
                                        <stop offset="0%" stopColor="#7c3aed" />
                                        <stop offset="100%" stopColor="#db2777" />
                                    </linearGradient>
                                </defs>
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Distribution Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6"
                >
                    <h3 className="text-lg font-bold text-neutral-900 mb-6 flex items-center gap-2">
                        <Users className="w-5 h-5 text-primary-600" />
                        Sponsor Distribution
                    </h3>
                    <div className="h-[300px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={distributionData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {distributionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend layout="horizontal" verticalAlign="bottom" align="center" wrapperStyle={{ paddingTop: '20px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text Overlay */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none pb-8">
                            <span className="text-3xl font-bold text-neutral-800">39</span>
                            <p className="text-xs text-neutral-500 font-medium">Total</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Top Sponsors Table */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card overflow-hidden"
                >
                    <div className="p-6 border-b border-white/20 bg-gradient-to-r from-primary-50/50 to-transparent">
                        <h3 className="font-bold text-neutral-900">Top Performing Sponsors</h3>
                    </div>
                    <table className="w-full text-left">
                        <thead className="bg-white/30 text-xs uppercase text-neutral-500 font-semibold">
                            <tr>
                                <th className="p-4 pl-6">Sponsor</th>
                                <th className="p-4">Contracts</th>
                                <th className="p-4 pr-6 text-right">Revenue</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                            {topSponsors.map((sponsor) => (
                                <tr key={sponsor.id} className="hover:bg-white/40 transition-colors">
                                    <td className="p-4 pl-6">
                                        <div className="flex items-center gap-3">
                                            <ProfileImage name={sponsor.name} size="sm" />
                                            <span className="font-semibold text-neutral-800">{sponsor.name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 text-neutral-600">{sponsor.contracts}</td>
                                    <td className="p-4 pr-6 text-right font-bold text-success-600">{sponsor.revenue}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </motion.div>

                {/* Expiring Contracts */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card overflow-hidden"
                >
                    <div className="p-6 border-b border-white/20 bg-gradient-to-r from-warning-50/50 to-transparent flex justify-between items-center">
                        <h3 className="font-bold text-neutral-900">Expiring Soon</h3>
                        <span className="bg-warning-100 text-warning-700 text-xs px-2 py-1 rounded-full font-bold">Next 30 Days</span>
                    </div>
                    <div className="divide-y divide-neutral-100">
                        {expiringContracts.map((contract) => (
                            <div key={contract.id} className="p-4 hover:bg-white/40 transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-warning-50 flex items-center justify-center text-warning-600">
                                        <AlertCircle className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-neutral-800">{contract.title}</p>
                                        <p className="text-sm text-neutral-500">{contract.sponsor}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-neutral-900">{contract.amount}</p>
                                    <p className="text-xs font-bold text-warning-600">{contract.daysLeft} days left</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
