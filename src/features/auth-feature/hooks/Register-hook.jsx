import { useNavigate } from "react-router-dom";
import { signupApi } from "@/features/auth-feature/api";
import { registerSchema } from "@/features/auth-feature/schemas";
import { useAuthMutation } from "@/features/auth-feature/hooks/useAuthMutation";

export function useRegisterHook() {
    const navigate = useNavigate();

    const { trigger, isPending, errorMessage } = useAuthMutation(signupApi, {
        fallbackError:
            "Unable to create account. Please check your details and try again.",
        onSuccess: (data, variables) => {
            sessionStorage.setItem("linkvault_pending_email", variables.email);
            navigate("/otp", {
                state: {
                    email: variables.email,
                    message:
                        data?.message ||
                        "Account registered successfully. A verification code has been sent to your email.",
                },
            });
        },
    });

    return {
        initialValues: {
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            agreeToTerms: false,
        },
        validationSchema: registerSchema,
        handleSubmit: (values) =>
            trigger({
                name: values.name.trim(),
                email: values.email.trim(),
                password: values.password,
                confirmPassword: values.confirmPassword,
            }),
        isPending,
        errorMessage,
    };
}
