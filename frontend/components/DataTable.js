'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp, ChevronsUpDown, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TableSkeleton } from '@/components/LoadingSkeleton';
import EmptyState from '@/components/EmptyState';

export default function DataTable({
    columns,
    data = [],
    onRowClick,
    loading = false,
    emptyText = "No data available"
}) {
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedData = [...data].sort((a, b) => {
        if (!sortConfig.key) return 0;

        // Support nested keys like 'sponsor.name'
        const getValue = (obj, path) => path.split('.').reduce((o, i) => (o ? o[i] : null), obj);

        const aValue = getValue(a, sortConfig.key);
        const bValue = getValue(b, sortConfig.key);

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
    });

    const getSortIcon = (key) => {
        if (sortConfig.key !== key) return <ChevronsUpDown className="w-4 h-4 text-neutral-400 opacity-50" />;
        return sortConfig.direction === 'asc'
            ? <ChevronUp className="w-4 h-4 text-primary-600" />
            : <ChevronDown className="w-4 h-4 text-primary-600" />;
    };

    if (loading) {
        return (
            <div className="w-full">
                {/* Render header for skeleton context */}
                <div className="glass-card mb-4 p-4 hidden md:block opacity-50">
                    <div className="flex justify-between">
                        {columns.map((col, i) => (
                            <div key={i} className="h-4 bg-neutral-200 rounded w-24"></div>
                        ))}
                    </div>
                </div>
                <TableSkeleton rows={5} columns={columns.length} />
            </div>
        );
    }

    if (data.length === 0) {
        return <EmptyState title={emptyText} icon={AlertCircle} />;
    }

    return (
        <div className="glass-card overflow-hidden w-full">
            <div className="overflow-x-auto custom-scrollbar">
                <table className="table-premium w-full text-left min-w-[800px]">
                    <thead>
                        <tr className="bg-neutral-50/50 border-b border-neutral-100">
                            {columns.map((col) => (
                                <th
                                    key={col.key || col.label}
                                    className={`p-4 font-semibold text-neutral-600 select-none ${col.sortable ? 'cursor-pointer hover:bg-neutral-100/50' : ''} ${col.className || ''}`}
                                    onClick={() => col.sortable && handleSort(col.key)}
                                >
                                    <div className={`flex items-center gap-2 ${col.align === 'right' ? 'justify-end' : ''}`}>
                                        {col.label}
                                        {col.sortable && getSortIcon(col.key)}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                        <AnimatePresence initial={false}>
                            {sortedData.map((row, index) => (
                                <motion.tr
                                    key={row.id || index}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.2, delay: index * 0.03 }}
                                    onClick={() => onRowClick && onRowClick(row)}
                                    className={`
                    transition-colors 
                    ${onRowClick ? 'cursor-pointer hover:bg-primary-50/30' : 'hover:bg-neutral-50/30'}
                  `}
                                >
                                    {columns.map((col) => (
                                        <td
                                            key={`${row.id}-${col.key || col.label}`}
                                            className={`p-4 ${col.align === 'right' ? 'text-right' : ''} ${col.tdClassName || ''}`}
                                        >
                                            {col.render ? col.render(row) : (
                                                col.nestedPath
                                                    ? col.key.split('.').reduce((o, i) => (o ? o[i] : ''), row) // Nested handling
                                                    : row[col.key]
                                            )}
                                        </td>
                                    ))}
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
