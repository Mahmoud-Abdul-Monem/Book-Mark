import { Outlet } from "react-router-dom";

export default function AuthLayout() {
    return (
        <div className="min-h-screen flex items-center justify-center  mx-0 w-full bg-vault-bg">
            <div className="w-full max-w-2xl">
                <Outlet />
            </div>
        </div>
    );
}