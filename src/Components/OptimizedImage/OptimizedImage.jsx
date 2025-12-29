import React, { useState } from 'react';

export default function OptimizedImage({ src, alt, className = '', ...props }) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);

    const blurDataUrl = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"%3E%3Cfilter id="b"%3E%3CfeGaussianBlur stdDeviation="20"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" fill="%23f3f4f6" filter="url(%23b)"/%3E%3C/svg%3E';

    return (
        <div className={`relative overflow-hidden ${className}`} {...props}>
            {}
            {!isLoaded && !hasError && (
                <img
                    src={blurDataUrl}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover"
                    aria-hidden="true"
                />
            )}

            {}
            <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                onLoad={() => setIsLoaded(true)}
                onError={() => setHasError(true)}
                className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'
                    } ${className}`}
            />

            {}
            {!isLoaded && !hasError && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                    <div className="w-8 h-8 border-3 border-main border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}

            {}
            {hasError && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                    <i className="fa-solid fa-image text-gray-400 text-4xl"></i>
                </div>
            )}
        </div>
    );
}
