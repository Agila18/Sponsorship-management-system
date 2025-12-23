'use client';

import { useEffect } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

export default function Error({ error, reset }) {
    const router = useRouter();

    useEffect(() => {
        // Log the error to an error reporting service
        console.error('Global Error Boundary Caught:', error);
    }, [error]);

    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-neutral-50 p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card max-w-md w-full p-8 text-center shadow-2xl"
            >
                <div className="w-16 h-16 bg-danger-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertTriangle className="w-8 h-8 text-danger-500" />
                </div>

                <h2 className="text-2xl font-bold text-neutral-900 mb-2">Something went wrong!</h2>
                <p className="text-neutral-600 mb-8">
                    We apologize for the inconvenience. An unexpected error has occurred.
                </p>

                <div className="space-y-3">
                    <Button
                        variant="primary"
                        fullWidth
                        onClick={() => reset()}
                        icon={RefreshCcw}
                    >
                        Try Again
                    </Button>

                    <Button
                        variant="ghost"
                        fullWidth
                        onClick={() => router.push('/')}
                        icon={Home}
                    >
                        Return to Dashboard
                    </Button>
                </div>

                {process.env.NODE_ENV === 'development' && error && (
                    <div className="mt-8 p-4 bg-neutral-100 rounded-lg text-left overflow-hidden">
                        <p className="text-xs font-mono text-danger-600 break-words">
                            {error.message || 'Unknown error'}
                        </p>
                        {error.digest && (
                            <p className="text-xs text-neutral-400 mt-2">Digest: {error.digest}</p>
                        )}
                    </div>
                )}
            </motion.div>
        </div>
    );
}
