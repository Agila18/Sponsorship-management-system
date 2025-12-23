'use client';
import { motion } from 'framer-motion';
import Button from './Button';

export default function EmptyState({
    icon: Icon,
    title,
    description,
    actionLabel,
    onAction,
    actionIcon,
    className = ''
}) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`
        glass-card p-12
        flex flex-col items-center justify-center text-center
        ${className}
      `}
        >
            <div className="p-4 rounded-full bg-neutral-50 mb-6">
                <div className="p-4 rounded-full bg-white shadow-sm">
                    {Icon && <Icon className="w-8 h-8 text-neutral-400" />}
                </div>
            </div>

            <h3 className="text-xl font-bold text-neutral-900 mb-2">
                {title}
            </h3>

            <p className="text-neutral-500 max-w-sm mb-8">
                {description}
            </p>

            {actionLabel && (
                <Button
                    variant="primary"
                    icon={actionIcon}
                    onClick={onAction}
                >
                    {actionLabel}
                </Button>
            )}
        </motion.div>
    );
}
