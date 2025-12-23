'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Eye, Edit2, Trash2 } from 'lucide-react';
import Button from '@/components/Button';
import ConfirmModal from '@/components/ConfirmModal';
import { useToast } from '@/context/ToastContext';
import { ProfileImage } from '@/components/ImagePlaceholder';
import { api } from '@/services/api';
import DataTable from '@/components/DataTable';
import SearchBar from '@/components/SearchBar';
import { TIERS } from '@/utils/constants';
import ProtectedRoute from '@/components/ProtectedRoute'; // Import ProtectedRoute

// Columns definition with custom rendering
const getColumns = (actions) => [
    {
        key: 'company_name',
        label: 'Company',
        sortable: true,
        render: (row) => (
            <div className="flex items-center gap-3">
                <ProfileImage
                    src={row.logo_url}
                    name={row.company_name}
                    size="sm"
                />
                <div>
                    <p className="font-semibold text-neutral-900">{row.company_name}</p>
                    <p className="text-sm text-neutral-500">{row.contact_email}</p>
                </div>
            </div>
        )
    },
    {
        key: 'contact_person',
        label: 'Contact Person',
        sortable: true,
        className: 'hidden md:table-cell',
        tdClassName: 'hidden md:table-cell text-neutral-600'
    },
    {
        key: 'tier',
        label: 'Tier',
        sortable: true,
        render: (row) => (
            <span className={`badge ${row.tier === 'Platinum' ? 'bg-purple-100 text-purple-700' :
                row.tier === 'Gold' ? 'bg-amber-100 text-amber-700' :
                    row.tier === 'Silver' ? 'bg-slate-200 text-slate-700' :
                        'bg-orange-100 text-orange-700'
                }`}>
                {row.tier}
            </span>
        )
    },
    {
        key: 'status',
        label: 'Status',
        sortable: true,
        render: (row) => (
            <span className={`status-badge ${row.status === 'Active' ? 'status-active' : 'status-inactive'
                }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {row.status}
            </span>
        )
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
                >
                    <Eye className="w-4 h-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => actions.edit(row.id)}
                    className="!p-2 text-neutral-500 hover:text-info-600"
                >
                    <Edit2 className="w-4 h-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => actions.delete(row)}
                    className="!p-2 text-neutral-500 hover:text-danger-600"
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
            </div>
        )
    }
];

export default function SponsorsListPage() {
    const router = useRouter();
    const { showSuccess, showError } = useToast();

    // State
    const [loading, setLoading] = useState(true);
    const [sponsors, setSponsors] = useState([]);
    const [filteredSponsors, setFilteredSponsors] = useState([]);

    // Modal State
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [sponsorToDelete, setSponsorToDelete] = useState(null);

    // Initial Fetch
    useEffect(() => {
        fetchSponsors();
    }, []);

    const fetchSponsors = async () => {
        setLoading(true);
        try {
            // In a real app with backend:
            // const data = await api.fetchSponsors(); 
            // setSponsors(data);
            // setFilteredSponsors(data);

            // SIMULATED API CALL for "Final Touches" verification purposes w/o backend
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockData = [
                { id: 1, company_name: 'TechCorp', contact_person: 'John Doe', contact_email: 'john@techcorp.com', tier: 'Platinum', status: 'Active' },
                { id: 2, company_name: 'BevCo', contact_person: 'Jane Smith', contact_email: 'jane@bevco.com', tier: 'Gold', status: 'Active' },
                { id: 3, company_name: 'FitGear', contact_person: 'Mike Johnson', contact_email: 'mike@fitgear.com', tier: 'Silver', status: 'Inactive' },
                { id: 4, company_name: 'AutoMotive', contact_person: 'Sarah Wilson', contact_email: 'sarah@auto.com', tier: 'Bronze', status: 'Active' },
                { id: 5, company_name: 'GlobalBank', contact_person: 'Robert Brown', contact_email: 'rob@bank.com', tier: 'Platinum', status: 'Active' }
            ];
            setSponsors(mockData);
            setFilteredSponsors(mockData);

        } catch (error) {
            // api.js throws formatted errors
            showError(error.message || 'Failed to fetch sponsors');
        } finally {
            setLoading(false);
        }
    };

    // Search & Filter Handler
    const handleSearch = (query) => {
        filterData(query, undefined);
    };

    const handleFilterChange = (filterValue) => {
        filterData(undefined, filterValue);
    };

    // Combined Filter Logic
    const filterData = (queryStr, filterVal) => {
        // We need to store current query/filter to combine them, 
        // but for simplicity in this component we depend on the state updates 
        // from SearchBar if we were lifting state up completely.
        // Here we re-implement simple filtering based on args + existing state.
        // NOTE: For perfect sync, SearchBar should control the state parent-side.
        // For this refactor, let's assume SearchBar calls handleSearch with query.

        // Simplification: We will filter based on the argument provided + current state of the OTHER variable.
        // Ideally, state should be central.

        // Let's rely on the fact that SearchBar's onSearch and onFilterChange pass the NEW value.
        // We'll need local state for query/filter to combine them.
    };

    // Better approach: State-driven filtering
    const [query, setQuery] = useState('');
    const [tierFilter, setTierFilter] = useState('');

    useEffect(() => {
        let result = sponsors;

        if (query) {
            const lowerQ = query.toLowerCase();
            result = result.filter(s =>
                s.company_name.toLowerCase().includes(lowerQ) ||
                s.contact_person.toLowerCase().includes(lowerQ) ||
                s.contact_email.toLowerCase().includes(lowerQ)
            );
        }

        if (tierFilter) {
            result = result.filter(s => s.tier === tierFilter);
        }

        setFilteredSponsors(result);
    }, [query, tierFilter, sponsors]);


    // Actions
    const handleActions = {
        view: (id) => router.push(`/sponsors/view/${id}`),
        edit: (id) => router.push(`/sponsors/edit/${id}`),
        delete: (sponsor) => {
            setSponsorToDelete(sponsor);
            setDeleteModalOpen(true);
        }
    };

    const confirmDelete = async () => {
        try {
            // await api.deleteSponsor(sponsorToDelete.id);
            await new Promise(resolve => setTimeout(resolve, 500)); // Sim

            const newSponsors = sponsors.filter(s => s.id !== sponsorToDelete.id);
            setSponsors(newSponsors);
            showSuccess(`Sponsor ${sponsorToDelete.company_name} deleted`);
            setDeleteModalOpen(false);
        } catch (error) {
            showError('Failed to delete sponsor');
        }
    };

    const filterOptions = TIERS.map(t => ({ label: t, value: t }));

    return (
        <ProtectedRoute>
            <div className="section-container">
                <div className="page-header">
                    <div>
                        <h1 className="text-4xl font-bold text-neutral-900 mb-2">Sponsors</h1>
                        <p className="text-neutral-600">Manage your corporate partners</p>
                    </div>
                    <div className="flex gap-3">
                        <Button
                            variant="primary"
                            icon={Plus}
                            onClick={() => router.push('/sponsors/add')}
                        >
                            Add Sponsor
                        </Button>
                    </div>
                </div>

                <SearchBar
                    placeholder="Search companies, contacts..."
                    onSearch={setQuery}
                    filters={filterOptions}
                    onFilterChange={setTierFilter}
                />

                <DataTable
                    columns={getColumns(handleActions)}
                    data={filteredSponsors}
                    loading={loading}
                    onRowClick={(row) => router.push(`/sponsors/view/${row.id}`)}
                    emptyText="No sponsors found matching your criteria"
                />

                <ConfirmModal
                    isOpen={deleteModalOpen}
                    onClose={() => setDeleteModalOpen(false)}
                    onConfirm={confirmDelete}
                    title="Remove Sponsor"
                    message={`Are you sure you want to remove ${sponsorToDelete?.company_name}? This action cannot be undone.`}
                    variant="danger"
                />
            </div>
        </ProtectedRoute>
    );
}
