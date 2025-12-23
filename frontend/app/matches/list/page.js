'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Edit2, Trash2, Eye, Calendar, MapPin, Trophy } from 'lucide-react';
import Button from '@/components/Button';
import ConfirmModal from '@/components/ConfirmModal';
import { useToast } from '@/context/ToastContext';
import DataTable from '@/components/DataTable';
import SearchBar from '@/components/SearchBar';
import { SPORTS } from '@/utils/constants';
import { format } from 'date-fns';

const getColumns = (actions) => [
    {
        key: 'name',
        label: 'Match',
        sortable: true,
        render: (row) => (
            <div className="flex items-center gap-3">
                <div className={`
          w-10 h-10 rounded-full flex items-center justify-center
          ${row.sport === 'Football' ? 'bg-emerald-100 text-emerald-600' :
                        row.sport === 'Basketball' ? 'bg-orange-100 text-orange-600' :
                            row.sport === 'Cricket' ? 'bg-blue-100 text-blue-600' :
                                'bg-purple-100 text-purple-600'}
        `}>
                    <Trophy className="w-5 h-5" />
                </div>
                <div>
                    <p className="font-semibold text-neutral-900">{row.name}</p>
                    <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider">{row.sport}</p>
                </div>
            </div>
        )
    },
    {
        key: 'date',
        label: 'Date & Time',
        sortable: true,
        render: (row) => (
            <div className="flex flex-col text-sm text-neutral-600">
                <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{format(new Date(row.date), 'MMM dd, yyyy')}</span>
                </div>
                <span className="text-xs text-neutral-400 pl-5">{row.time}</span>
            </div>
        )
    },
    {
        key: 'venue',
        label: 'Venue',
        render: (row) => (
            <div className="flex items-center gap-1.5 text-neutral-600">
                <MapPin className="w-4 h-4 text-neutral-400" />
                <span>{row.venue}</span>
            </div>
        )
    },
    {
        key: 'actions',
        label: '',
        align: 'right',
        render: (row) => (
            <div className="flex items-center justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                <Button variant="ghost" size="sm" onClick={() => actions.edit(row.id)} className="!p-2 text-neutral-500 hover:text-info-600">
                    <Edit2 className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" onClick={() => actions.delete(row)} className="!p-2 text-neutral-500 hover:text-danger-600">
                    <Trash2 className="w-4 h-4" />
                </Button>
            </div>
        )
    }
];

export default function MatchesListPage() {
    const router = useRouter();
    const { showSuccess, showError } = useToast();

    const [loading, setLoading] = useState(true);
    const [matches, setMatches] = useState([]);
    const [filteredMatches, setFilteredMatches] = useState([]);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedMatch, setSelectedMatch] = useState(null);

    const [query, setQuery] = useState('');
    const [sportFilter, setSportFilter] = useState('');

    useEffect(() => {
        fetchMatches();
    }, []);

    const fetchMatches = async () => {
        setLoading(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockMatches = [
                { id: 1, name: 'Championship Final', sport: 'Football', date: '2024-05-15', time: '18:00', venue: 'National Stadium' },
                { id: 2, name: 'City Derby', sport: 'Cricket', date: '2024-04-20', time: '14:30', venue: 'City Oval' },
                { id: 3, name: 'Opening Game', sport: 'Basketball', date: '2024-03-01', time: '19:00', venue: 'Super Dome' }
            ];
            setMatches(mockMatches);
        } catch (error) {
            showError('Failed to load matches');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let result = matches;
        if (query) {
            const lowerQ = query.toLowerCase();
            result = result.filter(m =>
                m.name.toLowerCase().includes(lowerQ) ||
                m.venue.toLowerCase().includes(lowerQ)
            );
        }
        if (sportFilter) {
            result = result.filter(m => m.sport === sportFilter);
        }
        setFilteredMatches(result);
    }, [query, sportFilter, matches]);

    const handleActions = {
        edit: (id) => router.push(`/matches/edit/${id}`),
        delete: (match) => {
            setSelectedMatch(match);
            setDeleteModalOpen(true);
        }
    };

    const handleDelete = async () => {
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            setMatches(matches.filter(m => m.id !== selectedMatch.id));
            showSuccess('Match deleted successfully');
            setDeleteModalOpen(false);
        } catch (error) {
            showError('Failed to delete match');
        }
    };

    const filterOptions = SPORTS.map(s => ({ label: s, value: s }));

    return (
        <div className="section-container">
            <div className="page-header">
                <div>
                    <h1 className="text-4xl font-bold text-neutral-900 mb-2">Matches</h1>
                    <p className="text-neutral-600">Schedule and manage events</p>
                </div>
                <Button variant="primary" icon={Plus} onClick={() => router.push('/matches/add')}>
                    Create Match
                </Button>
            </div>

            <SearchBar
                placeholder="Search match name, venue..."
                onSearch={setQuery}
                filters={filterOptions}
                onFilterChange={setSportFilter}
            />

            <DataTable
                columns={getColumns(handleActions)}
                data={filteredMatches}
                loading={loading}
                onRowClick={(row) => router.push(`/matches/edit/${row.id}`)} // Or View page if it existed
                emptyText="No matches scheduled"
            />

            <ConfirmModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDelete}
                title="Delete Match"
                message={`Are you sure you want to delete ${selectedMatch?.name}?`}
                variant="danger"
            />
        </div>
    );
}
