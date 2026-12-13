import axios from "axios";
import { getAuthToken, removeAuthToken } from "@/utils/cookies";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const apiClient = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

apiClient.interceptors.request.use(
    (config) => {
        const token = getAuthToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;
        const requestUrl = error?.config?.url || "";
        const isPublicAuthRequest =
            requestUrl.includes("/auth/login") ||
            requestUrl.includes("/auth/signup") ||
            requestUrl.includes("/auth/verify-otp") ||
            requestUrl.includes("/auth/resend-otp") ||
            requestUrl.includes("/auth/forgot-password") ||
            requestUrl.includes("/auth/reset-password") ||
            requestUrl.includes("/auth/google");

        if (status === 401 && !isPublicAuthRequest) {
            removeAuthToken();
        }

        return Promise.reject(error);
    }
);


export function extractApiErrorMessage(
    error,
    fallback = "Something went wrong. Please try again."
) {
    const data = error?.response?.data;
    if (Array.isArray(data?.message)) {
        return data.message[0] || fallback;
    }
    if (typeof data?.message === "string" && data.message.trim()) {
        return data.message;
    }
    if (typeof error?.message === "string" && error.message.trim()) {
        return error.message;
    }
    return fallback;
}
