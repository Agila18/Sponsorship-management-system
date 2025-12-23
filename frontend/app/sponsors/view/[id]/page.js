'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
    ArrowLeft, Edit, Trash2, Mail, Phone, MapPin,
    Building2, Award, Calendar, FileText, DollarSign,
    TrendingUp, Users
} from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import { useToast } from '@/context/ToastContext';
import ConfirmModal from '@/components/ConfirmModal';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ProfileImage } from '@/components/ImagePlaceholder';
import { format } from 'date-fns';

export default function SponsorDetailPage() {
    const router = useRouter();
    const params = useParams();
    const { showSuccess, showError } = useToast();
    const [loading, setLoading] = useState(true);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [sponsor, setSponsor] = useState(null);

    useEffect(() => {
        fetchSponsor();
    }, [params.id]);

    const fetchSponsor = async () => {
        try {
            setLoading(true);

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Mock data
            const mockSponsor = {
                id: params.id,
                name: 'Nike',
                contact_person: 'John Smith',
                email: 'john@nike.com',
                phone: '+1-555-0101',
                address: '123 Sports Ave, Portland, OR 97209',
                tier: 'Platinum',
                logo: null,
                status: 'Active',
                joined_date: '2023-01-15',
                total_contracts: 5,
                active_contracts: 3,
                total_revenue: '$150,000',
                recent_contracts: [
                    {
                        id: 1,
                        title: 'Championship Sponsorship 2024',
                        start_date: '2024-01-01',
                        end_date: '2024-12-31',
                        amount: '$50,000',
                        status: 'Active'
                    },
                    {
                        id: 2,
                        title: 'Jersey Sponsorship',
                        start_date: '2023-06-01',
                        end_date: '2024-05-31',
                        amount: '$30,000',
                        status: 'Active'
                    }
                ]
            };

            setSponsor(mockSponsor);
        } catch (error) {
            showError('Failed to load sponsor');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));

            showSuccess(`${sponsor.name} deleted successfully`);
            router.push('/sponsors/list');
        } catch (error) {
            showError('Failed to delete sponsor');
        }
    };

    const getTierBadge = (tier) => {
        const badges = {
            Platinum: 'badge-lg bg-gradient-to-r from-slate-400 to-slate-600 text-white border-0 shadow-lg',
            Gold: 'badge-lg bg-gradient-to-r from-yellow-400 to-yellow-600 text-white border-0 shadow-lg',
            Silver: 'badge-lg bg-gradient-to-r from-gray-300 to-gray-500 text-white border-0 shadow-lg',
            Bronze: 'badge-lg bg-gradient-to-r from-orange-400 to-orange-600 text-white border-0 shadow-lg'
        };
        return badges[tier] || 'badge-neutral';
    };

    if (loading) {
        return (
            <div className="section-container">
                <LoadingSpinner size="lg" text="Loading sponsor details..." fullScreen />
            </div>
        );
    }

    if (!sponsor) {
        return (
            <div className="section-container">
                <div className="glass-card p-12 text-center">
                    <p className="text-neutral-600 mb-4">Sponsor not found</p>
                    <Button
                        variant="primary"
                        onClick={() => router.push('/sponsors/list')}
                    >
                        Back to List
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="section-container">
            {/* Back Button */}
            <Button
                variant="ghost"
                icon={ArrowLeft}
                onClick={() => router.push('/sponsors/list')}
                className="mb-6"
            >
                Back to Sponsors
            </Button>

            {/* Header Profile Section */}
            <div className="glass-card p-8 mb-8 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6">
                    <ProfileImage
                        src={sponsor.logo}
                        name={sponsor.name}
                        size="xl"
                        className="ring-4 ring-white shadow-xl"
                    />

                    <div className="flex-1 text-center md:text-left">
                        <div className="flex flex-col md:flex-row items-center gap-4 mb-2">
                            <h1 className="text-3xl font-bold text-neutral-900">
                                {sponsor.name}
                            </h1>
                            <span className={getTierBadge(sponsor.tier)}>
                                {sponsor.tier}
                            </span>
                            <span className={`badge ${sponsor.status === 'Active' ? 'badge-success' : 'badge-neutral'}`}>
                                {sponsor.status}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-neutral-600 mb-6">
                            <div className="flex items-center gap-2">
                                <User className="w-4 h-4" />
                                <span>{sponsor.contact_person}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                <span>{sponsor.address}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>Joined {format(new Date(sponsor.joined_date), 'MMM yyyy')}</span>
                            </div>
                        </div>

                        <div className="flex gap-3 justify-center md:justify-start">
                            <Button
                                variant="primary"
                                icon={Edit}
                                onClick={() => router.push(`/sponsors/edit/${sponsor.id}`)}
                            >
                                Edit Sponsor
                            </Button>
                            <Button
                                variant="danger"
                                icon={Trash2}
                                onClick={() => setDeleteModalOpen(true)}
                            >
                                Delete
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="glass-card p-6 flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-success-100 text-success-600">
                        <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-neutral-600">Total Revenue</p>
                        <p className="text-2xl font-bold text-neutral-900">{sponsor.total_revenue}</p>
                    </div>
                </div>
                <div className="glass-card p-6 flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-primary-100 text-primary-600">
                        <FileText className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-neutral-600">Active Contracts</p>
                        <p className="text-2xl font-bold text-neutral-900">{sponsor.active_contracts}</p>
                    </div>
                </div>
                <div className="glass-card p-6 flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-accent-100 text-accent-600">
                        <Award className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-neutral-600">Total Contracts</p>
                        <p className="text-2xl font-bold text-neutral-900">{sponsor.total_contracts}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Contact Information */}
                <div className="glass-card p-6 h-fit">
                    <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                        <Building2 className="w-5 h-5" />
                        Contact Details
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3">
                            <Mail className="w-5 h-5 text-neutral-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-neutral-500">Email Address</p>
                                <a href={`mailto:${sponsor.email}`} className="text-primary-600 hover:underline">
                                    {sponsor.email}
                                </a>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Phone className="w-5 h-5 text-neutral-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-neutral-500">Phone Number</p>
                                <a href={`tel:${sponsor.phone}`} className="text-neutral-900 hover:text-primary-600">
                                    {sponsor.phone}
                                </a>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-neutral-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-neutral-500">Headquarters</p>
                                <p className="text-neutral-900">{sponsor.address}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Contracts */}
                <div className="lg:col-span-2 glass-card p-6">
                    <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Recent Contracts
                    </h3>
                    <div className="space-y-4">
                        {sponsor.recent_contracts.map((contract) => (
                            <div
                                key={contract.id}
                                className="flex items-center justify-between p-4 rounded-xl bg-neutral-50 hover:bg-white border border-neutral-100 hover:border-primary-100 transition-all group"
                            >
                                <div>
                                    <h4 className="font-semibold text-neutral-900 group-hover:text-primary-600 transition-colors">
                                        {contract.title}
                                    </h4>
                                    <p className="text-sm text-neutral-500">
                                        {format(new Date(contract.start_date), 'MMM yyyy')} - {format(new Date(contract.end_date), 'MMM yyyy')}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-neutral-900">{contract.amount}</p>
                                    <span className="text-xs font-medium text-success-600 bg-success-50 px-2 py-1 rounded-lg">
                                        {contract.status}
                                    </span>
                                </div>
                            </div>
                        ))}

                        <Button
                            variant="ghost"
                            fullWidth
                            className="mt-2"
                            onClick={() => router.push(`/contracts/list?sponsorId=${sponsor.id}`)}
                        >
                            View All Contracts
                        </Button>
                    </div>
                </div>
            </div>

            <ConfirmModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Delete Sponsor"
                message={`Are you sure you want to delete ${sponsor.name}? All associated contracts and matches will be affected.`}
                confirmText="Delete Sponsor"
                variant="danger"
            />
        </div>
    );
}
