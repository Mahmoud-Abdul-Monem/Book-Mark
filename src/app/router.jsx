import { Routes, Route } from "react-router-dom";
import AuthLayout from "@/components/layouts/AuthLayout";
import ProtectedRoute from "@/components/routes/ProtectedRoute";
import GuestRoute from "@/components/routes/GuestRoute";
import Home from "@/app/routes/Home.route";
import Login from "@/app/routes/Login.route";
import Register from "@/app/routes/Register.route";
import ForgetPassword from "@/app/routes/Forget-Password.route";
import ResetPassword from "@/app/routes/Reset-Password.route";
import Otp from "@/app/routes/Otp.route";
import NotFound from "@/app/routes/Not-Found.route";

export default function AppRouter() {
    return (
        <Routes>
            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Home />} />
            </Route>

            <Route element={<GuestRoute />}>
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forget-password" element={<ForgetPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/otp" element={<Otp />} />
                </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
