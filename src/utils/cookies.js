import Cookies from "js-cookie";

const ACCESS_TOKEN_KEY = "accessToken";

const getCookieOptions = (rememberMe = false) => ({
    sameSite: "lax",
    path: "/",
    ...(typeof window !== "undefined" && window.location.protocol === "https:"
        ? { secure: true }
        : {}),
    ...(rememberMe ? { expires: 7 } : {}),
});


export function getAuthToken() {
    return Cookies.get(ACCESS_TOKEN_KEY) || null;
}


export function setAuthToken(token, rememberMe = false) {
    if (!token) return;
    Cookies.set(ACCESS_TOKEN_KEY, token, getCookieOptions(rememberMe));
}


export function removeAuthToken() {
    Cookies.remove(ACCESS_TOKEN_KEY, { path: "/" });
}


export function hasAuthToken() {
    return Boolean(getAuthToken());
}
