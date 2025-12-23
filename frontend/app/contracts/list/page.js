'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Eye, RefreshCw, Trash2, Download } from 'lucide-react';
import Button from '@/components/Button';
import ConfirmModal from '@/components/ConfirmModal';
import { useToast } from '@/context/ToastContext';
import { ProfileImage } from '@/components/ImagePlaceholder';
import DataTable from '@/components/DataTable';
import SearchBar from '@/components/SearchBar';
import { CONTRACT_STATUSES } from '@/utils/constants';
import { format } from 'date-fns';
import { exportToCSV } from '@/utils/export';

// Columns definition
const getColumns = (actions) => [
    {
        key: 'sponsor_name',
        label: 'Sponsor & Contract',
        sortable: true,
        render: (row) => (
            <div className="flex items-center gap-3">
                <ProfileImage
                    src={row.sponsor_logo}
                    name={row.sponsor_name}
                    size="sm"
                />
                <div>
                    <p className="font-semibold text-neutral-900">{row.sponsor_name}</p>
                    <p className="text-sm text-neutral-500">{row.title}</p>
                </div>
            </div>
        )
    },
    {
        key: 'date_range',
        label: 'Duration',
        render: (row) => (
            <div className="flex flex-col text-sm text-neutral-600">
                <span>{format(new Date(row.start_date), 'MMM dd, yyyy')}</span>
                <span className="text-xs text-neutral-400">to</span>
                <span>{format(new Date(row.end_date), 'MMM dd, yyyy')}</span>
            </div>
        )
    },
    {
        key: 'amount',
        label: 'Amount',
        sortable: true,
        render: (row) => <span className="font-bold text-neutral-900">{row.amount}</span>
    },
    {
        key: 'status',
        label: 'Status',
        sortable: true,
        render: (row) => {
            const styles = {
                Active: 'bg-success-100 text-success-700',
                Expired: 'bg-danger-100 text-danger-700',
                'Expiring Soon': 'bg-warning-100 text-warning-700'
            };
            return (
                <span className={`px-2 py-1 rounded-lg text-xs font-semibold ${styles[row.status] || 'bg-neutral-100'}`}>
                    {row.status}
                </span>
            );
        }
    },
    {
        key: 'actions',
        label: '',
        align: 'right',
        render: (row) => (
            <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => actions.view(row.id)}
                    className="!p-2 text-neutral-500 hover:text-primary-600"
                    title="View"
                >
                    <Eye className="w-4 h-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => actions.renew(row)}
                    className="!p-2 text-neutral-500 hover:text-success-600"
                    title="Renew"
                >
                    <RefreshCw className="w-4 h-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => actions.delete(row)}
                    className="!p-2 text-neutral-500 hover:text-danger-600"
                    title="Delete"
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
            </div>
        )
    }
];

export default function ContractsListPage() {
    const router = useRouter();
    const { showSuccess, showError } = useToast();

    const [loading, setLoading] = useState(true);
    const [contracts, setContracts] = useState([]);
    const [filteredContracts, setFilteredContracts] = useState([]);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedContract, setSelectedContract] = useState(null);

    // Search/Filter state
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        fetchContracts();
    }, []);

    const fetchContracts = async () => {
        setLoading(true);
        try {
            // Simulation
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockContracts = [
                { id: 1, title: 'Championship Sponsorship 2024', sponsor_name: 'Nike', start_date: '2024-01-01', end_date: '2024-12-31', amount: '$50,000', status: 'Active' },
                { id: 2, title: 'Kit Supplier Agreement', sponsor_name: 'Adidas', start_date: '2023-01-01', end_date: '2025-12-31', amount: '$120,000', status: 'Active' },
                { id: 3, title: 'Match Day Partner', sponsor_name: 'Puma', start_date: '2023-06-01', end_date: '2023-12-31', amount: '$15,000', status: 'Expired' },
                { id: 4, title: 'Stadium Naming Rights', sponsor_name: 'Emirates', start_date: '2020-01-01', end_date: '2025-01-15', amount: '$500,000', status: 'Expiring Soon' }
            ];
            setContracts(mockContracts);
        } catch (error) {
            showError('Failed to load contracts');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let result = contracts;
        if (query) {
            const lowerQ = query.toLowerCase();
            result = result.filter(c =>
                c.title.toLowerCase().includes(lowerQ) ||
                c.sponsor_name.toLowerCase().includes(lowerQ)
            );
        }
        if (statusFilter) {
            result = result.filter(c => c.status === statusFilter);
        }
        setFilteredContracts(result);
    }, [query, statusFilter, contracts]);

    const handleActions = {
        view: (id) => router.push(`/contracts/view/${id}`),
        renew: (contract) => showSuccess(`Renewing contract for ${contract.sponsor_name}`),
        delete: (contract) => {
            setSelectedContract(contract);
            setDeleteModalOpen(true);
        }
    };

    const handleDelete = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            setContracts(contracts.filter(c => c.id !== selectedContract.id));
            showSuccess('Contract deleted successfully');
            setDeleteModalOpen(false);
        } catch (error) {
            showError('Failed to delete contract');
        }
    };

    const handleExport = () => {
        exportToCSV(filteredContracts, 'contracts_export');
        showSuccess('Contracts exported successfully');
    };

    const filterOptions = CONTRACT_STATUSES.map(s => ({ label: s, value: s }));

    return (
        <div className="section-container">
            <div className="page-header">
                <div>
                    <h1 className="text-4xl font-bold text-neutral-900 mb-2">Contracts</h1>
                    <p className="text-neutral-600">Manage your agreements</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" icon={Download} onClick={handleExport}>
                        Export
                    </Button>
                    <Button variant="primary" icon={Plus} onClick={() => router.push('/contracts/create')}>
                        New Contract
                    </Button>
                </div>
            </div>

            <SearchBar
                placeholder="Search contracts or sponsors..."
                onSearch={setQuery}
                filters={filterOptions}
                onFilterChange={setStatusFilter}
            />

            <DataTable
                columns={getColumns(handleActions)}
                data={filteredContracts}
                loading={loading}
                onRowClick={(row) => router.push(`/contracts/view/${row.id}`)}
                emptyText="No contracts found"
            />

            <ConfirmModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Delete Contract"
                message={`Are you sure you want to delete ${selectedContract?.title}?`}
                variant="danger"
            />
        </div>
    );
}
