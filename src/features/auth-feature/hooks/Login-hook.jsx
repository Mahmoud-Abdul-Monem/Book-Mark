import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { useTimeout } from "hookli";
import { loginApi } from "@/features/auth-feature/api";
import { loginSchema } from "@/features/auth-feature/schemas";
import { useAuthMutation } from "@/features/auth-feature/hooks/useAuthMutation";
import { setAuthToken } from "@/utils/cookies";

export function useLoginHook() {
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();

    const routeState = location.state || {};
    const [infoMessage, setInfoMessage] = useState(
        routeState.verifiedMessage || routeState.resetMessage || ""
    );

    useTimeout(() => setInfoMessage(""), infoMessage ? 6000 : null);

    const { trigger, isPending, errorMessage } = useAuthMutation(
        ({ email, password }) => loginApi({ email, password }),
        {
            fallbackError: "Invalid email or password.",
            onSuccess: (data, variables) => {
                if (data?.accessToken) {
                    setAuthToken(data.accessToken, Boolean(variables.rememberMe));
                }
                if (data?.user) {
                    queryClient.setQueryData(["auth", "profile"], data.user);
                } else {
                    queryClient.invalidateQueries({ queryKey: ["auth", "profile"] });
                }
                navigate("/", { replace: true });
            },
        }
    );

    return {
        initialValues: {
            email: routeState.email || "",
            password: "",
            rememberMe: false,
        },
        validationSchema: loginSchema,
        handleSubmit: (values) =>
            trigger({
                email: values.email.trim(),
                password: values.password,
                rememberMe: values.rememberMe,
            }),
        isPending,
        errorMessage,
        infoMessage,
    };
}
