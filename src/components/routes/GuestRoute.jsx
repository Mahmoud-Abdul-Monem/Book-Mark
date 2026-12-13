import { Navigate, Outlet } from "react-router-dom";
import { hasAuthToken } from "@/utils/cookies";


export default function GuestRoute() {
    if (hasAuthToken()) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}
