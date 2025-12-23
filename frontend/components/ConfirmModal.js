'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, HelpCircle, X } from 'lucide-react';

export default function ConfirmModal({
    isOpen,
    onClose,
    onConfirm,
    title = 'Confirm Action',
    message = 'Are you sure you want to proceed?',
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    variant = 'danger'
}) {
    if (!isOpen) return null;

    const variants = {
        danger: {
            icon: AlertTriangle,
            gradient: 'from-danger-600 to-danger-700',
            iconBg: 'from-danger-500 to-danger-600',
            shadow: 'shadow-[0_0_30px_rgba(239,68,68,0.3)]'
        },
        warning: {
            icon: AlertCircle,
            gradient: 'from-warning-600 to-warning-700',
            iconBg: 'from-warning-500 to-warning-600',
            shadow: 'shadow-[0_0_30px_rgba(245,158,11,0.3)]'
        },
        info: {
            icon: Info,
            gradient: 'from-primary-600 to-primary-700',
            iconBg: 'from-primary-500 to-primary-600',
            shadow: 'shadow-[0_0_30px_rgba(59,130,246,0.3)]'
        },
        primary: {
            icon: HelpCircle,
            gradient: 'from-primary-600 to-accent-600',
            iconBg: 'from-primary-500 to-accent-500',
            shadow: 'shadow-[0_0_30px_rgba(59,130,246,0.3)]'
        }
    };

    const config = variants[variant];
    const Icon = config.icon;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                {/* Modal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    transition={{ type: 'spring', duration: 0.5 }}
                    className="relative glass-card p-8 max-w-md w-full"
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600 transition-colors p-1 hover:bg-neutral-100 rounded-lg"
                        aria-label="Close modal"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="flex flex-col items-center text-center gap-4">
                        {/* Icon */}
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ delay: 0.1, type: 'spring' }}
                            className={`p-4 rounded-2xl bg-gradient-to-br ${config.iconBg} ${config.shadow}`}
                        >
                            <Icon className="w-8 h-8 text-white" />
                        </motion.div>

                        {/* Title */}
                        <h3 className="text-2xl font-bold text-neutral-900 leading-tight">
                            {title}
                        </h3>

                        {/* Message */}
                        <p className="text-neutral-600 leading-relaxed text-base">
                            {message}
                        </p>

                        {/* Action Buttons */}
                        <div className="flex gap-3 w-full mt-4">
                            <button
                                onClick={onClose}
                                className="flex-1 px-6 py-3 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-semibold rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
                            >
                                {cancelText}
                            </button>
                            <button
                                onClick={() => {
                                    onConfirm();
                                    onClose();
                                }}
                                className={`flex-1 px-6 py-3 bg-gradient-to-r ${config.gradient} text-white font-semibold rounded-xl ${config.shadow} hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95`}
                            >
                                {confirmText}
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
