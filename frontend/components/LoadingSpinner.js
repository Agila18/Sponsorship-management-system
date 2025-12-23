'use client';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoadingSpinner({
    size = 'md',
    text = '',
    fullScreen = false
}) {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16'
    };

    const ringSize = {
        sm: 'w-8 h-8',
        md: 'w-16 h-16',
        lg: 'w-24 h-24',
        xl: 'w-32 h-32'
    };

    const content = (
        <div className="flex flex-col items-center justify-center gap-4 p-8">
            <div className="relative" style={{ width: ringSize[size].split(' ')[0].replace('w-', '') + 'px', height: ringSize[size].split(' ')[0].replace('w-', '') + 'px' }}>
                {/* Outer spinning ring */}
                <motion.div
                    className="absolute inset-0 rounded-full border-4 border-primary-200"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                />

                {/* Middle spinning ring */}
                <motion.div
                    className="absolute inset-2 rounded-full border-4 border-transparent border-t-accent-500"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />

                {/* Inner icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <Loader2 className={`${sizes[size]} text-primary-600 animate-spin`} />
                </div>
            </div>

            {text && (
                <motion.p
                    className="text-sm text-neutral-600 font-medium"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    {text}
                </motion.p>
            )}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                {content}
            </div>
        );
    }

    return content;
}
