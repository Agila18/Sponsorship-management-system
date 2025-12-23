'use client';
import { useState, useEffect } from 'react';
import { Search, Filter, X } from 'lucide-react';

export default function SearchBar({
    placeholder = "Search...",
    onSearch,
    filters = [],
    onFilterChange
}) {
    const [query, setQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('');

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(query);
        }, 300);

        return () => clearTimeout(timer);
    }, [query, onSearch]);

    const handleClear = () => {
        setQuery('');
        onSearch('');
    };

    const handleFilterSelect = (e) => {
        const value = e.target.value;
        setActiveFilter(value);
        if (onFilterChange) {
            onFilterChange(value);
        }
    };

    return (
        <div className="glass-card p-4 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
                {/* Search Input */}
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={placeholder}
                        className="input-premium pl-12 pr-10 w-full"
                    />
                    {query && (
                        <button
                            onClick={handleClear}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-neutral-100 text-neutral-400 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Filter Dropdown */}
                {filters.length > 0 && (
                    <div className="relative md:w-64">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                        <select
                            value={activeFilter}
                            onChange={handleFilterSelect}
                            className="select-premium pl-12 w-full appearance-none"
                        >
                            <option value="">All Filter</option>
                            {filters.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>
        </div>
    );
}
