import { useNavigate } from "react-router-dom";
import { forgotPasswordApi } from "@/features/auth-feature/api";
import { forgetPasswordSchema } from "@/features/auth-feature/schemas";
import { useAuthMutation } from "@/features/auth-feature/hooks/useAuthMutation";

export function useForgetPasswordHook() {
    const navigate = useNavigate();

    const { trigger, isPending, errorMessage } = useAuthMutation(
        forgotPasswordApi,
        {
            fallbackError: "Unable to send reset code. Please try again.",
            onSuccess: (data, variables) => {
                sessionStorage.setItem("linkvault_reset_email", variables.email);
                navigate("/reset-password", {
                    state: {
                        email: variables.email,
                        message:
                            data?.message ||
                            "If an account with this email exists, a password reset code has been sent.",
                    },
                });
            },
        }
    );

    return {
        initialValues: { email: "" },
        validationSchema: forgetPasswordSchema,
        handleSubmit: (values) => trigger({ email: values.email.trim() }),
        isPending,
        errorMessage,
    };
}
