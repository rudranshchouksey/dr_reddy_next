import axios, { AxiosRequestConfig, AxiosResponse } from 'axios';
import { apiHeaders, baseUrl } from '@/lib/config/config';

// Create default Axios instance
const axiosInstance = axios.create({
    baseURL: baseUrl,
    headers: apiHeaders,
});

// Request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        return Promise.reject(error);
    }
);

export const apiRequest = async <T = unknown>(
    endpoint: string,
    options: AxiosRequestConfig = {},
    customBaseUrl?: string
): Promise<AxiosResponse<T>> => {
    const config: AxiosRequestConfig = {
        url: endpoint,
        ...options,
    };

    // Use a temporary instance if custom base URL is provided
    if (customBaseUrl) {
        const tempInstance = axios.create({
            baseURL: customBaseUrl,
            headers: apiHeaders,
        });
        return tempInstance.request<T>(config);
    }

    return axiosInstance.request<T>(config);
};

export default axiosInstance;