import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCountdown, useTimeout } from "hookli";
import { resendOtpApi, verifyOtpApi } from "@/features/auth-feature/api";
import { otpSchema } from "@/features/auth-feature/schemas";
import { useOtpInputs } from "@/features/auth-feature/hooks/useOtpInputs";
import { useAuthMutation } from "@/features/auth-feature/hooks/useAuthMutation";
import { setAuthToken } from "@/utils/cookies";

export function useOtpHook() {
    const navigate = useNavigate();
    const location = useLocation();
    const routeState = location.state || {};

    const email =
        routeState.email || sessionStorage.getItem("linkvault_pending_email") || "";

    const [successMessage, setSuccessMessage] = useState(routeState.message || "");
    const [remainingAttempts, setRemainingAttempts] = useState(5);
    const [isBlocked, setIsBlocked] = useState(false);

    const otpInputs = useOtpInputs(4);

    const [secondsLeft, { startCountdown, stopCountdown, resetCountdown }] =
        useCountdown({ countStart: 60, intervalMs: 1000, countStop: 0 });

    useEffect(() => {
        startCountdown();
    }, [startCountdown]);

    useTimeout(() => setSuccessMessage(""), successMessage ? 5000 : null);

    const verifyMutation = useAuthMutation(verifyOtpApi, {
        fallbackError: "Invalid or expired OTP code.",
        onSuccess: (data) => {
            sessionStorage.removeItem("linkvault_pending_email");
            if (data?.accessToken) {
                setAuthToken(data.accessToken);
                navigate("/", { replace: true });
                return;
            }
            navigate("/login", {
                replace: true,
                state: {
                    email,
                    verifiedMessage:
                        data?.message ||
                        "Account verified successfully. You can now log in.",
                },
            });
        },
    });

    const resendMutation = useAuthMutation(resendOtpApi, {
        fallbackError: "Failed to resend verification code.",
        onSuccess: (data) => {
            setSuccessMessage(
                data?.message || "A new verification code has been sent to your email."
            );
            if (typeof data?.remainingAttempts === "number") {
                setRemainingAttempts(data.remainingAttempts);
            }
            resetCountdown();
            startCountdown();
        },
        onError: (error) => {
            setSuccessMessage("");
            if (error?.response?.status === 429) {
                setIsBlocked(true);
                setRemainingAttempts(0);
                stopCountdown();
            }
        },
    });

    const handleResend = () => {
        if (!email || isBlocked || secondsLeft > 0 || resendMutation.isPending) {
            return;
        }
        resendMutation.trigger({ email: email.trim() });
    };

    return {
        email,
        initialValues: { email, otp: "" },
        validationSchema: otpSchema,
        handleSubmit: (values) =>
            verifyMutation.trigger({ email: values.email.trim(), otp: values.otp }),
        handleResend,
        isVerifying: verifyMutation.isPending,
        isResending: resendMutation.isPending,
        errorMessage: verifyMutation.errorMessage || resendMutation.errorMessage,
        successMessage,
        remainingAttempts,
        isBlocked,
        secondsLeft,
        formattedCountdown: `00:${String(secondsLeft).padStart(2, "0")}`,
        canResend:
            Boolean(email) &&
            !isBlocked &&
            secondsLeft === 0 &&
            !resendMutation.isPending,
        ...otpInputs,
    };
}
