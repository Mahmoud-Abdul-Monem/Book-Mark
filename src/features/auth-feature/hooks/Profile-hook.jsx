import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfileApi } from "@/features/auth-feature/api";
import { extractApiErrorMessage } from "@/lib/axios";
import { hasAuthToken, removeAuthToken } from "@/utils/cookies";

export function useProfileHook() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const profileQuery = useQuery({
        queryKey: ["auth", "profile"],
        queryFn: getProfileApi,
        enabled: hasAuthToken(),
        retry: false,
    });

    useEffect(() => {
        if (profileQuery.isError && !hasAuthToken()) {
            queryClient.clear();
            navigate("/login", { replace: true });
        }
    }, [profileQuery.isError, queryClient, navigate]);

    const logout = () => {
        removeAuthToken();
        sessionStorage.removeItem("linkvault_pending_email");
        sessionStorage.removeItem("linkvault_reset_email");
        queryClient.clear();
        navigate("/login", { replace: true });
    };

    return {
        user: profileQuery.data,
        isLoading: profileQuery.isLoading,
        isError: profileQuery.isError,
        errorMessage: profileQuery.isError
            ? extractApiErrorMessage(profileQuery.error, "Unable to load profile.")
            : "",
        refetch: profileQuery.refetch,
        logout,
    };
}
