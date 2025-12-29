export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return '';

    return input
        .trim()
        .replace(/[<>]/g, '')
        .slice(0, 1000);
};

export const sanitizeHTML = (html) => {
    if (typeof html !== 'string') return '';

    const div = document.createElement('div');
    div.textContent = html;
    return div.innerHTML;
};

export const isValidEmail = (email) => {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email) && email.length <= 254;
};

export const isValidPhone = (phone) => {
    const phoneRegex = /^01[0125][0-9]{8}$/;
    return phoneRegex.test(phone);
};

export const validatePassword = (password) => {
    if (!password || password.length < 8) {
        return { isValid: false, message: 'Password must be at least 8 characters' };
    }

    if (password.length > 128) {
        return { isValid: false, message: 'Password too long' };
    }

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[@$!%*?&]/.test(password);

    if (!hasUpperCase || !hasLowerCase || !hasNumbers || !hasSpecialChar) {
        return {
            isValid: false,
            message: 'Password must contain uppercase, lowercase, number and special character'
        };
    }

    return { isValid: true, message: '' };
};

export const sanitizeToken = (token) => {
    if (typeof token !== 'string') return null;

    const jwtRegex = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+$/;

    if (!jwtRegex.test(token)) return null;
    if (token.length > 2048) return null;

    return token;
};

export const sanitizeURL = (url, allowedDomains = []) => {
    try {
        const urlObj = new URL(url);

        if (!['http:', 'https:'].includes(urlObj.protocol)) {
            return null;
        }

        if (allowedDomains.length > 0) {
            const isAllowed = allowedDomains.some(domain =>
                urlObj.hostname === domain || urlObj.hostname.endsWith(`.${domain}`)
            );

            if (!isAllowed) return null;
        }

        return urlObj.href;
    } catch (error) {
        return null;
    }
};

export const checkRateLimit = (key, maxAttempts = 5, windowMs = 60000) => {
    const now = Date.now();
    const storageKey = `rateLimit_${key}`;

    try {
        const dataStr = localStorage.getItem(storageKey);
        const data = dataStr ? JSON.parse(dataStr) : { attempts: [], windowStart: now };

        data.attempts = data.attempts.filter(timestamp => now - timestamp < windowMs);

        if (data.attempts.length >= maxAttempts) {
            return false;
        }

        data.attempts.push(now);
        localStorage.setItem(storageKey, JSON.stringify(data));

        return true;
    } catch (error) {
        console.warn('Rate limit check failed:', error);
        return true;
    }
};

export const clearRateLimit = (key) => {
    try {
        localStorage.removeItem(`rateLimit_${key}`);
    } catch (error) {
        console.warn('Failed to clear rate limit:', error);
    }
};

export const secureStorage = {
    setItem: (key, value) => {
        try {
            if (typeof key !== 'string' || !key) {
                throw new Error('Invalid storage key');
            }

            const sanitizedKey = sanitizeInput(key);
            const stringValue = typeof value === 'string' ? value : JSON.stringify(value);

            if (stringValue.length > 5 * 1024 * 1024) {
                throw new Error('Value too large for storage');
            }

            localStorage.setItem(sanitizedKey, stringValue);
        } catch (error) {
            console.error('SecureStorage setItem failed:', error);
            throw error;
        }
    },

    getItem: (key) => {
        try {
            if (typeof key !== 'string' || !key) {
                return null;
            }

            const sanitizedKey = sanitizeInput(key);
            return localStorage.getItem(sanitizedKey);
        } catch (error) {
            console.error('SecureStorage getItem failed:', error);
            return null;
        }
    },

    removeItem: (key) => {
        try {
            if (typeof key !== 'string' || !key) {
                return;
            }

            const sanitizedKey = sanitizeInput(key);
            localStorage.removeItem(sanitizedKey);
        } catch (error) {
            console.error('SecureStorage removeItem failed:', error);
        }
    }
};

export const preventClickjacking = () => {
    if (window.self !== window.top) {
        console.warn('Clickjacking attempt detected');
        return false;
    }
    return true;
};

export const generateSecureRandom = (length = 32) => {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};
