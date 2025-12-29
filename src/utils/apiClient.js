import axios from 'axios';
import { sanitizeToken, sanitizeURL, checkRateLimit, secureStorage } from './security';

const API_BASE_URL = 'https://ecommerce.routemisr.com/api/v1';
const API_TIMEOUT = 15000;
const MAX_RETRIES = 2;

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: API_TIMEOUT,
    headers: {
        'Content-Type': 'application/json',
    },
    transformResponse: [function (data) {
        if (typeof data === 'string') {
            try {
                return JSON.parse(data);
            } catch (e) {
                return data;
            }
        }
        return data;
    }],
});

apiClient.interceptors.request.use(
    (config) => {
        const token = secureStorage.getItem('token');
        if (token) {
            const sanitizedToken = sanitizeToken(token);
            if (sanitizedToken) {
                config.headers.token = sanitizedToken;
            } else {
                secureStorage.removeItem('token');
            }
        }

        const fullURL = `${config.baseURL}${config.url}`;
        const sanitizedURL = sanitizeURL(fullURL, ['ecommerce.routemisr.com']);

        if (!sanitizedURL) {
            return Promise.reject(new Error('Invalid request URL'));
        }

        config.metadata = { startTime: Date.now() };

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

apiClient.interceptors.response.use(
    (response) => {
        if (response.config.metadata) {
            const duration = Date.now() - response.config.metadata.startTime;
        }
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            secureStorage.removeItem('token');
            window.location.href = '/#/Login';
            return Promise.reject(error);
        }

        if (error.response?.status === 429) {
            return Promise.reject(new Error('Too many requests. Please try again later.'));
        }

        if (!error.response && originalRequest._retryCount < MAX_RETRIES) {
            originalRequest._retryCount = (originalRequest._retryCount || 0) + 1;

            const delay = Math.pow(2, originalRequest._retryCount) * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));

            return apiClient(originalRequest);
        }

        return Promise.reject(error);
    }
);

export const secureRequest = async ({
    method = 'GET',
    endpoint,
    data = null,
    config = {},
    rateLimitKey = null,
    maxAttempts = 10,
}) => {
    if (rateLimitKey && !checkRateLimit(rateLimitKey, maxAttempts)) {
        throw new Error('Too many requests. Please wait before trying again.');
    }

    try {
        const response = await apiClient({
            method,
            url: endpoint,
            data,
            ...config,
        });

        return response.data;
    } catch (error) {
        const safeError = {
            message: error.response?.data?.message || error.message || 'An error occurred',
            status: error.response?.status,
            code: error.code,
        };

        throw safeError;
    }
};

export const apiGet = (endpoint, config = {}) => {
    return secureRequest({ method: 'GET', endpoint, config });
};

export const apiPost = (endpoint, data, config = {}) => {
    return secureRequest({ method: 'POST', endpoint, data, config });
};

export const apiPut = (endpoint, data, config = {}) => {
    return secureRequest({ method: 'PUT', endpoint, data, config });
};

export const apiDelete = (endpoint, config = {}) => {
    return secureRequest({ method: 'DELETE', endpoint, config });
};

export default apiClient;
