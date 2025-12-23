'use client';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    icon: Icon,
    iconPosition = 'left',
    loading = false,
    disabled = false,
    fullWidth = false,
    onClick,
    className = '',
    type = 'button',
    ...props
}) {
    const variants = {
        primary: 'bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-white shadow-lg hover:shadow-glow',
        secondary: 'bg-white border-2 border-neutral-200 hover:border-primary-500 hover:bg-primary-50 text-neutral-700',
        success: 'bg-gradient-to-r from-success-500 to-success-600 hover:from-success-600 hover:to-success-700 text-white shadow-lg hover:shadow-[0_0_25px_rgba(34,197,94,0.4)]',
        danger: 'bg-gradient-to-r from-danger-500 to-danger-600 hover:from-danger-600 hover:to-danger-700 text-white shadow-lg hover:shadow-[0_0_25px_rgba(239,68,68,0.4)]',
        warning: 'bg-gradient-to-r from-warning-500 to-warning-600 hover:from-warning-600 hover:to-warning-700 text-white shadow-lg hover:shadow-[0_0_25px_rgba(245,158,11,0.4)]',
        ghost: 'bg-transparent hover:bg-neutral-100 text-neutral-700',
        outline: 'bg-transparent border-2 border-primary-600 hover:bg-primary-600 text-primary-600 hover:text-white',
        link: 'bg-transparent hover:bg-primary-50 text-primary-600 underline-offset-4 hover:underline'
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg'
    };

    const isDisabled = disabled || loading;

    return (
        <motion.button
            whileHover={!isDisabled ? { scale: 1.02 } : {}}
            whileTap={!isDisabled ? { scale: 0.98 } : {}}
            onClick={onClick}
            disabled={isDisabled}
            type={type}
            className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        rounded-xl font-semibold
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        relative overflow-hidden
        ${className}
      `}
            {...props}
        >
            {/* Loading spinner */}
            {loading && (
                <Loader2 className="w-5 h-5 animate-spin" />
            )}

            {/* Left icon */}
            {!loading && Icon && iconPosition === 'left' && (
                <Icon className="w-5 h-5" />
            )}

            {/* Button text */}
            {children}

            {/* Right icon */}
            {!loading && Icon && iconPosition === 'right' && (
                <Icon className="w-5 h-5" />
            )}

            {/* Ripple effect on click */}
            {!isDisabled && (
                <motion.span
                    className="absolute inset-0 bg-white/20 rounded-xl"
                    initial={{ scale: 0, opacity: 0 }}
                    whileTap={{ scale: 2, opacity: [0, 0.3, 0] }}
                    transition={{ duration: 0.5 }}
                />
            )}
        </motion.button>
    );
}
