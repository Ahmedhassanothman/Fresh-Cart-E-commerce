import { useEffect } from 'react';

const useImageCache = () => {
    useEffect(() => {
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => {
                navigator.serviceWorker.register('/image-sw.js', { scope: '/' })
                    .then(registration => {
                        console.log('Image ServiceWorker registered: ', registration.scope);
                    })
                    .catch(error => {
                        console.log('Image ServiceWorker registration failed: ', error);
                    });
            });
        }
    }, []);
};

export default useImageCache;
