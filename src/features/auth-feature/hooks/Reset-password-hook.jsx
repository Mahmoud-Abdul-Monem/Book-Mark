import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTimeout } from "hookli";
import { resetPasswordApi } from "@/features/auth-feature/api";
import { resetPasswordSchema } from "@/features/auth-feature/schemas";
import { useOtpInputs } from "@/features/auth-feature/hooks/useOtpInputs";
import { useAuthMutation } from "@/features/auth-feature/hooks/useAuthMutation";

export function useResetPasswordHook() {
    const navigate = useNavigate();
    const location = useLocation();
    const routeState = location.state || {};

    const passedEmail =
        routeState.email || sessionStorage.getItem("linkvault_reset_email") || "";

    const [infoMessage, setInfoMessage] = useState(routeState.message || "");
    const otpInputs = useOtpInputs(4);

    useTimeout(() => setInfoMessage(""), infoMessage ? 6000 : null);

    const { trigger, isPending, errorMessage } = useAuthMutation(
        resetPasswordApi,
        {
            fallbackError:
                "Failed to reset password. Please check your reset code and try again.",
            onSuccess: (data, variables) => {
                sessionStorage.removeItem("linkvault_reset_email");
                navigate("/login", {
                    replace: true,
                    state: {
                        email: variables.email,
                        resetMessage:
                            data?.message || "Password has been reset successfully.",
                    },
                });
            },
        }
    );

    return {
        passedEmail,
        initialValues: {
            email: passedEmail,
            otp: "",
            newPassword: "",
            confirmNewPassword: "",
        },
        validationSchema: resetPasswordSchema,
        handleSubmit: (values) =>
            trigger({
                email: values.email.trim(),
                otp: values.otp,
                newPassword: values.newPassword,
                confirmNewPassword: values.confirmNewPassword,
            }),
        isPending,
        errorMessage,
        infoMessage,
        ...otpInputs,
    };
}
