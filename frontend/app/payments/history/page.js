'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Filter, Plus, FileText, Download, DollarSign, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import EmptyState from '@/components/EmptyState';
import { useToast } from '@/context/ToastContext';
import { TableSkeleton } from '@/components/LoadingSkeleton';
import { ProfileImage } from '@/components/ImagePlaceholder';
import { format } from 'date-fns';

export default function PaymentHistoryPage() {
    const router = useRouter();
    const { showSuccess, showError } = useToast();
    const [loading, setLoading] = useState(true);
    const [payments, setPayments] = useState([]);
    const [filteredPayments, setFilteredPayments] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        fetchPayments();
    }, []);

    useEffect(() => {
        filterPayments();
    }, [payments, searchQuery, filterStatus]);

    const fetchPayments = async () => {
        try {
            setLoading(true);
            await new Promise(resolve => setTimeout(resolve, 1000));

            const mockPayments = [
                {
                    id: 1,
                    sponsor_name: 'Nike',
                    sponsor_logo: null,
                    contract_title: 'Championship Sponsorship 2024',
                    amount: '$10,000',
                    date: '2024-03-15',
                    status: 'Received',
                    method: 'Bank Transfer'
                },
                {
                    id: 2,
                    sponsor_name: 'Adidas',
                    sponsor_logo: null,
                    contract_title: 'Kit Supplier Agreement',
                    amount: '$5,000',
                    date: '2024-03-10',
                    status: 'Pending',
                    method: 'Check'
                },
                {
                    id: 3,
                    sponsor_name: 'Puma',
                    sponsor_logo: null,
                    contract_title: 'Match Day Partner',
                    amount: '$2,500',
                    date: '2024-02-28',
                    status: 'Overdue',
                    method: 'Online'
                }
            ];
            setPayments(mockPayments);
        } catch (error) {
            showError('Failed to load payments');
        } finally {
            setLoading(false);
        }
    };

    const filterPayments = () => {
        let filtered = payments;
        if (searchQuery) {
            filtered = filtered.filter(p =>
                p.sponsor_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.contract_title.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
        if (filterStatus !== 'all') {
            filtered = filtered.filter(p => p.status === filterStatus);
        }
        setFilteredPayments(filtered);
    };

    const getStatusBadge = (status) => {
        const styles = {
            Received: 'bg-success-100 text-success-700',
            Pending: 'bg-warning-100 text-warning-700',
            Overdue: 'bg-danger-100 text-danger-700'
        };
        return styles[status] || 'bg-neutral-100 text-neutral-700';
    };

    const exportCSV = () => {
        // Basic CSV export simulation
        showSuccess('Exporting payment history...');
    };

    if (loading) {
        return (
            <div className="section-container">
                <div className="skeleton h-12 w-64 mb-8" />
                <TableSkeleton rows={5} columns={5} />
            </div>
        );
    }

    return (
        <div className="section-container">
            <div className="page-header">
                <div>
                    <h1 className="text-4xl font-bold text-neutral-900 mb-2">Payment History</h1>
                    <p className="text-neutral-600">Track all incoming sponsorship payments</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary" icon={Download} onClick={exportCSV}>
                        Export
                    </Button>
                    <Button variant="primary" icon={DollarSign} onClick={() => router.push('/payments/record')}>
                        Record Payment
                    </Button>
                </div>
            </div>

            <div className="glass-card p-6 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                        <input
                            type="text"
                            placeholder="Search sponsor, contract..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="input-premium pl-12"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="select-premium pl-12"
                        >
                            <option value="all">All Status</option>
                            <option value="Received">Received</option>
                            <option value="Pending">Pending</option>
                            <option value="Overdue">Overdue</option>
                        </select>
                    </div>
                </div>
            </div>

            {filteredPayments.length === 0 ? (
                <EmptyState
                    icon={DollarSign}
                    title="No payments found"
                    description="No transactions match your criteria"
                    actionLabel="Record Payment"
                    onAction={() => router.push('/payments/record')}
                    actionIcon={Plus}
                />
            ) : (
                <div className="glass-card overflow-hidden">
                    <table className="table-premium w-full text-left">
                        <thead>
                            <tr className="bg-neutral-50/50">
                                <th className="p-4 pl-6 font-semibold text-neutral-600">Date</th>
                                <th className="p-4 font-semibold text-neutral-600">Sponsor</th>
                                <th className="p-4 font-semibold text-neutral-600">Contract</th>
                                <th className="p-4 font-semibold text-neutral-600">Amount</th>
                                <th className="p-4 pr-6 font-semibold text-neutral-600 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-100">
                            {filteredPayments.map((payment, index) => (
                                <motion.tr
                                    key={payment.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    className="hover:bg-neutral-50/50 transition-colors"
                                >
                                    <td className="p-4 pl-6">
                                        <span className="text-sm font-medium text-neutral-600">
                                            {format(new Date(payment.date), 'MMM dd, yyyy')}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <ProfileImage
                                                src={payment.sponsor_logo}
                                                name={payment.sponsor_name}
                                                size="sm"
                                                className="w-8 h-8 text-xs"
                                            />
                                            <span className="font-semibold text-neutral-900">{payment.sponsor_name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className="text-sm text-neutral-600 line-clamp-1">{payment.contract_title}</span>
                                    </td>
                                    <td className="p-4">
                                        <span className="font-bold text-neutral-900">{payment.amount}</span>
                                    </td>
                                    <td className="p-4 pr-6 text-right">
                                        <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${getStatusBadge(payment.status)}`}>
                                            {payment.status}
                                        </span>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
