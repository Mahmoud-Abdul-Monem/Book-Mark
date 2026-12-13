import { useCallback, useRef } from "react";
import { useList } from "hookli";

export function useOtpInputs(length = 4) {
    const [digits, { set, updateAt, reset }] = useList(() =>
        Array(length).fill("")
    );
    const inputRefs = useRef([]);

    const syncOtp = (next, setFieldValue) => {
        setFieldValue?.("otp", next.join(""));
    };

    const handleDigitChange = useCallback(
        (index, rawValue, setFieldValue) => {
            const char = rawValue.replace(/\D/g, "").slice(-1);
            updateAt(index, char);

            const next = [...digits];
            next[index] = char;
            syncOtp(next, setFieldValue);

            if (char && index < length - 1) {
                inputRefs.current[index + 1]?.focus();
            }
        },
        [digits, length, updateAt]
    );

    const handleKeyDown = useCallback(
        (index, event, setFieldValue) => {
            if (event.key === "Backspace") {
                event.preventDefault();
                const next = [...digits];
                if (next[index]) {
                    next[index] = "";
                    updateAt(index, "");
                } else if (index > 0) {
                    next[index - 1] = "";
                    updateAt(index - 1, "");
                    inputRefs.current[index - 1]?.focus();
                }
                syncOtp(next, setFieldValue);
                return;
            }

            if (event.key === "ArrowLeft" && index > 0) {
                event.preventDefault();
                inputRefs.current[index - 1]?.focus();
            } else if (event.key === "ArrowRight" && index < length - 1) {
                event.preventDefault();
                inputRefs.current[index + 1]?.focus();
            }
        },
        [digits, length, updateAt]
    );

    const handlePaste = useCallback(
        (event, setFieldValue) => {
            const pasted = event.clipboardData
                .getData("text")
                .replace(/\D/g, "")
                .slice(0, length);

            if (!pasted) return;
            event.preventDefault();

            const next = Array.from({ length }, (_, idx) => pasted[idx] || "");
            set(next);
            syncOtp(next, setFieldValue);
            inputRefs.current[Math.min(pasted.length, length - 1)]?.focus();
        },
        [length, set]
    );

    const resetDigits = useCallback(
        (setFieldValue) => {
            reset();
            setFieldValue?.("otp", "");
            inputRefs.current[0]?.focus();
        },
        [reset]
    );

    return {
        digits,
        otpValue: digits.join(""),
        inputRefs,
        handleDigitChange,
        handleKeyDown,
        handlePaste,
        resetDigits,
    };
}
