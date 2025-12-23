'use client';
import { motion } from 'framer-motion';

export default function LoadingSkeleton({
    count = 1,
    className = '',
    variant = 'text'
}) {
    const variants = {
        text: 'h-4 w-full',
        title: 'h-8 w-3/4',
        avatar: 'w-12 h-12 rounded-full',
        card: 'h-64 w-full rounded-2xl',
        button: 'h-12 w-32 rounded-xl',
        image: 'h-48 w-full rounded-xl'
    };

    return (
        <>
            {Array.from({ length: count }).map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className={`skeleton ${variants[variant]} ${className}`}
                />
            ))}
        </>
    );
}

// Card Skeleton Component
export function CardSkeleton({ count = 1 }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="glass-card p-6 space-y-4">
                    <LoadingSkeleton variant="image" />
                    <LoadingSkeleton variant="title" />
                    <LoadingSkeleton count={2} />
                    <div className="flex gap-2 pt-4">
                        <LoadingSkeleton variant="button" />
                        <LoadingSkeleton variant="button" />
                    </div>
                </div>
            ))}
        </div>
    );
}

// Table Skeleton Component
export function TableSkeleton({ rows = 5, columns = 4 }) {
    return (
        <div className="glass-card overflow-hidden">
            <table className="table-premium">
                <thead>
                    <tr>
                        {Array.from({ length: columns }).map((_, i) => (
                            <th key={i}>
                                <LoadingSkeleton className="h-4 w-24" />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {Array.from({ length: rows }).map((_, i) => (
                        <tr key={i}>
                            {Array.from({ length: columns }).map((_, j) => (
                                <td key={j}>
                                    <LoadingSkeleton />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
