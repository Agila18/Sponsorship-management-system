'use client';
import { useEffect } from 'react';
import { X, CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Toast({ message, type = 'info', onClose, duration = 4000 }) {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const config = {
        success: {
            icon: CheckCircle,
            gradient: 'from-success-500 to-success-600',
            border: 'border-success-400',
            shadow: 'shadow-[0_0_25px_rgba(34,197,94,0.3)]'
        },
        error: {
            icon: XCircle,
            gradient: 'from-danger-500 to-danger-600',
            border: 'border-danger-400',
            shadow: 'shadow-[0_0_25px_rgba(239,68,68,0.3)]'
        },
        warning: {
            icon: AlertCircle,
            gradient: 'from-warning-500 to-warning-600',
            border: 'border-warning-400',
            shadow: 'shadow-[0_0_25px_rgba(245,158,11,0.3)]'
        },
        info: {
            icon: Info,
            gradient: 'from-primary-500 to-primary-600',
            border: 'border-primary-400',
            shadow: 'shadow-[0_0_25px_rgba(59,130,246,0.3)]'
        }
    };

    const { icon: Icon, gradient, border, shadow } = config[type];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, x: 100, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 100, scale: 0.8 }}
                className="relative"
            >
                <div className={`
          bg-gradient-to-r ${gradient} text-white
          px-6 py-4 rounded-2xl ${shadow}
          border-2 ${border}
          backdrop-blur-sm flex items-center gap-4
          min-w-[320px] max-w-md
        `}>
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                    >
                        <Icon className="w-6 h-6 flex-shrink-0" />
                    </motion.div>

                    <p className="flex-1 font-medium text-sm leading-relaxed">{message}</p>

                    <button
                        onClick={onClose}
                        className="flex-shrink-0 hover:bg-white/20 p-1.5 rounded-lg transition-colors"
                        aria-label="Close notification"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Animated progress bar */}
                <motion.div
                    initial={{ width: '100%' }}
                    animate={{ width: '0%' }}
                    transition={{ duration: duration / 1000, ease: 'linear' }}
                    className="absolute bottom-0 left-0 h-1 bg-white/40 rounded-full"
                />
            </motion.div>
        </AnimatePresence>
    );
}
