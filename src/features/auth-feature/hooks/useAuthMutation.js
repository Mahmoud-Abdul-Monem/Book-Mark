import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useDebounceCallback } from "hookli";
import { extractApiErrorMessage } from "@/lib/axios";

export function useAuthMutation(mutationFn, { fallbackError, onSuccess, onError } = {}) {
    const [errorMessage, setErrorMessage] = useState("");

    const mutation = useMutation({
        mutationFn,
        onSuccess: (data, variables) => {
            setErrorMessage("");
            onSuccess?.(data, variables);
        },
        onError: (error) => {
            const msg = extractApiErrorMessage(error, fallbackError);
            setErrorMessage(msg);
            onError?.(error, msg);
        },
    });

    const trigger = useDebounceCallback(
        (payload) => {
            if (mutation.isPending) return;
            setErrorMessage("");
            mutation.mutate(payload);
        },
        400,
        { leading: true, trailing: false }
    );

    return {
        trigger,
        isPending: mutation.isPending,
        errorMessage,
        setErrorMessage,
    };
}
