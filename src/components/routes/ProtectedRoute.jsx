import { Navigate, Outlet } from "react-router-dom";
import { hasAuthToken } from "@/utils/cookies";


export default function ProtectedRoute() {
    if (!hasAuthToken()) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
