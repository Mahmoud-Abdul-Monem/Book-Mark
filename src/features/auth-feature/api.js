import { apiClient } from "@/lib/axios";


export async function healthCheckApi() {
    const { data } = await apiClient.get("/");
    return data;
}


export async function signupApi(payload) {
    const { data } = await apiClient.post("/auth/signup", payload);
    return data;
}


export async function verifyOtpApi(payload) {
    const { data } = await apiClient.post("/auth/verify-otp", payload);
    return data;
}


export async function resendOtpApi(payload) {
    const { data } = await apiClient.post("/auth/resend-otp", payload);
    return data;
}


export async function loginApi(payload) {
    const { data } = await apiClient.post("/auth/login", payload);
    return data;
}


export async function googleAuthApi(payload) {
    const { data } = await apiClient.post("/auth/google", payload);
    return data;
}


export async function forgotPasswordApi(payload) {
    const { data } = await apiClient.post("/auth/forgot-password", payload);
    return data;
}


export async function resetPasswordApi(payload) {
    const { data } = await apiClient.post("/auth/reset-password", payload);
    return data;
}


export async function getProfileApi() {
    const { data } = await apiClient.get("/auth/profile");
    return data;
}
