'use client';
import { useState, useEffect } from 'react';
import {
    Users, Trophy, FileText, DollarSign,
    TrendingUp, Calendar, Plus
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import DashboardHero from '@/components/DashboardHero';
import StatCard from '@/components/StatCard';
import RecentActivity from '@/components/RecentActivity';
import Button from '@/components/Button';
import LoadingSpinner from '@/components/LoadingSpinner';
import { CardSkeleton } from '@/components/LoadingSkeleton';
import ProtectedRoute from '@/components/ProtectedRoute';

export default function DashboardPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [recentActivities, setRecentActivities] = useState([]);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Mock data
            setStats({
                totalSponsors: 24,
                activeContracts: 18,
                upcomingMatches: 6,
                totalRevenue: '$245,000'
            });

            setRecentActivities([
                {
                    id: 1,
                    type: 'sponsor_added',
                    title: 'New Sponsor Added',
                    description: 'Nike has been added as a platinum sponsor',
                    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
                    userName: 'Nike',
                    avatar: null
                },
                {
                    id: 2,
                    type: 'contract_signed',
                    title: 'Contract Signed',
                    description: 'Adidas contract renewed for 2 years',
                    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
                    userName: 'Adidas',
                    avatar: null
                },
                {
                    id: 3,
                    type: 'payment_received',
                    title: 'Payment Received',
                    description: 'Received $50,000 from Puma',
                    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
                    userName: 'Puma',
                    avatar: null
                },
                {
                    id: 4,
                    type: 'match_scheduled',
                    title: 'Match Scheduled',
                    description: 'Championship Final scheduled for Dec 28',
                    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
                    userName: 'System',
                    avatar: null
                },
                {
                    id: 5,
                    type: 'contract_expiring',
                    title: 'Contract Expiring Soon',
                    description: 'Reebok contract expires in 30 days',
                    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
                    userName: 'System',
                    avatar: null
                }
            ]);

        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="section-container">
                <div className="mb-8">
                    <div className="skeleton h-48 rounded-3xl" />
                </div>
                <CardSkeleton count={4} />
            </div>
        );
    }

    return (
        <ProtectedRoute>
            <div className="section-container">
                {/* Hero Section */}
                <DashboardHero userName="Admin" />

                {/* Quick Actions */}
                <div className="flex flex-wrap gap-3 mb-8">
                    <Button
                        variant="primary"
                        icon={Plus}
                        onClick={() => router.push('/sponsors/add')}
                    >
                        Add Sponsor
                    </Button>
                    <Button
                        variant="secondary"
                        icon={Trophy}
                        onClick={() => router.push('/matches/add')}
                    >
                        Schedule Match
                    </Button>
                    <Button
                        variant="secondary"
                        icon={FileText}
                        onClick={() => router.push('/contracts/create')}
                    >
                        Create Contract
                    </Button>
                    <Button
                        variant="secondary"
                        icon={DollarSign}
                        onClick={() => router.push('/payments/record')}
                    >
                        Record Payment
                    </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard
                        title="Total Sponsors"
                        value={stats?.totalSponsors || 0}
                        icon={Users}
                        trend="up"
                        trendValue="+12%"
                        gradient="from-primary-500 to-primary-600"
                        index={0}
                    />
                    <StatCard
                        title="Active Contracts"
                        value={stats?.activeContracts || 0}
                        icon={FileText}
                        trend="up"
                        trendValue="+8%"
                        gradient="from-success-500 to-success-600"
                        index={1}
                    />
                    <StatCard
                        title="Upcoming Matches"
                        value={stats?.upcomingMatches || 0}
                        icon={Trophy}
                        gradient="from-accent-500 to-accent-600"
                        index={2}
                    />
                    <StatCard
                        title="Total Revenue"
                        value={stats?.totalRevenue || '$0'}
                        icon={DollarSign}
                        trend="up"
                        trendValue="+23%"
                        gradient="from-warning-500 to-warning-600"
                        index={3}
                    />
                </div>

                {/* Recent Activity & Quick Links */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Activity - Takes 2 columns */}
                    <div className="lg:col-span-2">
                        <RecentActivity activities={recentActivities} />
                    </div>

                    {/* Quick Stats */}
                    <div className="space-y-6">
                        {/* Contract Status */}
                        <div className="glass-card p-6">
                            <h3 className="text-lg font-bold text-neutral-900 mb-4">
                                Contract Status
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-neutral-600">Active</span>
                                    <span className="text-sm font-bold text-success-600">18</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-neutral-600">Expiring Soon</span>
                                    <span className="text-sm font-bold text-warning-600">3</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-neutral-600">Expired</span>
                                    <span className="text-sm font-bold text-danger-600">2</span>
                                </div>
                            </div>
                        </div>

                        {/* Payment Overview */}
                        <div className="glass-card p-6">
                            <h3 className="text-lg font-bold text-neutral-900 mb-4">
                                Payment Overview
                            </h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-neutral-600">Received</span>
                                    <span className="text-sm font-bold text-success-600">$180K</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-neutral-600">Pending</span>
                                    <span className="text-sm font-bold text-warning-600">$65K</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-neutral-600">Expected</span>
                                    <span className="text-sm font-bold text-info-600">$245K</span>
                                </div>
                            </div>
                        </div>

                        {/* Upcoming Events */}
                        <div className="glass-card p-6">
                            <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                Upcoming Events
                            </h3>
                            <div className="space-y-3">
                                <div className="p-3 bg-primary-50 rounded-xl border border-primary-100">
                                    <p className="text-sm font-semibold text-primary-900">
                                        Championship Final
                                    </p>
                                    <p className="text-xs text-primary-600 mt-1">
                                        Dec 28, 2025
                                    </p>
                                </div>
                                <div className="p-3 bg-accent-50 rounded-xl border border-accent-100">
                                    <p className="text-sm font-semibold text-accent-900">
                                        Contract Review
                                    </p>
                                    <p className="text-xs text-accent-600 mt-1">
                                        Jan 5, 2026
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}
