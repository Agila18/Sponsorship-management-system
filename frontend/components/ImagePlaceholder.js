'use client';
import { useState } from 'react';
import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ImagePlaceholder({
    src,
    alt,
    width,
    height,
    className = '',
    fallbackText = '',
    objectFit = 'cover',
    rounded = 'rounded-xl',
    showOverlay = false,
    overlayContent = null
}) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    // Fallback if image fails to load
    if (hasError || !src) {
        return (
            <div
                className={`
          ${className} ${rounded}
          bg-gradient-to-br from-neutral-100 to-neutral-200
          flex flex-col items-center justify-center
          text-neutral-400 p-6
        `}
                style={{ width, height }}
            >
                <ImageOff className="w-12 h-12 mb-2" />
                <p className="text-sm font-medium text-center">
                    {fallbackText || 'Image not available'}
                </p>
            </div>
        );
    }

    return (
        <div className={`relative ${className} ${rounded} overflow-hidden group`}>
            {/* Loading skeleton */}
            {isLoading && (
                <div className="absolute inset-0 skeleton" />
            )}

            {/* Image */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isLoading ? 0 : 1 }}
                transition={{ duration: 0.3 }}
            >
                <Image
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    className={`${objectFit === 'cover' ? 'object-cover' : 'object-contain'} w-full h-full`}
                    onLoadingComplete={() => setIsLoading(false)}
                    onError={() => {
                        setIsLoading(false);
                        setHasError(true);
                    }}
                />
            </motion.div>

            {/* Overlay on hover */}
            {showOverlay && !isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end p-4"
                >
                    {overlayContent}
                </motion.div>
            )}
        </div>
    );
}

// Profile Image with Initials Fallback
export function ProfileImage({
    src,
    name,
    size = 'md',
    className = ''
}) {
    const [hasError, setHasError] = useState(false);

    const sizes = {
        sm: 'w-10 h-10 text-sm',
        md: 'w-16 h-16 text-xl',
        lg: 'w-24 h-24 text-3xl',
        xl: 'w-32 h-32 text-4xl'
    };

    const getInitials = (name) => {
        return name
            ?.split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2) || '?';
    };

    if (!src || hasError) {
        return (
            <div className={`
        ${sizes[size]} ${className}
        rounded-full
        bg-gradient-to-br from-primary-500 to-accent-500
        flex items-center justify-center
        text-white font-bold
        shadow-lg
      `}>
                {getInitials(name)}
            </div>
        );
    }

    return (
        <div className={`${sizes[size]} ${className} rounded-full overflow-hidden ring-4 ring-white shadow-lg`}>
            <Image
                src={src}
                alt={name}
                width={128}
                height={128}
                className="w-full h-full object-cover"
                onError={() => setHasError(true)}
            />
        </div>
    );
}
