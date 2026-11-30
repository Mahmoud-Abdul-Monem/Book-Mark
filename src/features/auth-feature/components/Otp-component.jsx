import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { TfiEmail } from "react-icons/tfi";
import { FiArrowLeft, FiArrowRight, FiShield } from "react-icons/fi";

const OTP_LENGTH = 6;

export default function OtpComponent() {
    const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
    const [secondsLeft, setSecondsLeft] = useState(59);
    const inputRefs = useRef([]);

    useEffect(() => {
        if (secondsLeft <= 0) return;
        const timer = setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [secondsLeft]);

    const handleChange = (index, value) => {
        const digit = value.replace(/\D/g, "").slice(-1);
        const next = [...otp];
        next[index] = digit;
        setOtp(next);

        if (digit && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
        if (!pasted) return;
        const next = Array(OTP_LENGTH).fill("");
        pasted.split("").forEach((char, i) => {
            next[i] = char;
        });
        setOtp(next);
        const focusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
        inputRefs.current[focusIndex]?.focus();
    };

    const handleResend = () => {
        if (secondsLeft > 0) return;
        setSecondsLeft(59);
        setOtp(Array(OTP_LENGTH).fill(""));
        inputRefs.current[0]?.focus();
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ otp: otp.join("") });
    };

    const formattedTime = `00:${String(secondsLeft).padStart(2, "0")}`;

    return (
        <div className="w-full flex flex-col items-center justify-center py-6 sm:py-8 px-4">
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7 max-w-[440px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/15 border border-vault-primary/30 text-vault-primary-light text-vault-2xs font-medium mb-3">
                    <FiShield className="w-3.5 h-3.5 shrink-0" />
                    <span>Identity Verification</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-vault-text tracking-tight">
                    Enter verification code
                </h1>
                <p className="mt-2 text-vault-xs sm:text-vault-sm text-vault-text-muted leading-relaxed">
                    We sent a 6-digit verification code to your email. Enter it below to verify your identity.
                </p>
            </div>

            <div className="w-full max-w-[440px] bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-5 sm:p-7">
                <div className="flex items-center justify-between gap-2 bg-vault-bg/70 border border-vault-border rounded-vault-md px-3.5 py-2.5 mb-5">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <TfiEmail className="w-4 h-4 text-vault-placeholder shrink-0" />
                        <span className="text-vault-xs sm:text-vault-sm text-vault-text truncate">
                            you@domain.com
                        </span>
                    </div>
                    <Link
                        to="/forget-password"
                        className="text-vault-xs font-medium text-vault-link hover:text-vault-primary-light transition-colors shrink-0"
                    >
                        Change
                    </Link>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <label className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary text-center">
                            6-Digit Verification Code
                        </label>
                        <div className="grid grid-cols-6 gap-2 sm:gap-2.5" onPaste={handlePaste}>
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) => {
                                        inputRefs.current[index] = el;
                                    }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    aria-label={`Digit ${index + 1}`}
                                    className="w-full aspect-square bg-vault-bg/70 text-vault-text text-center text-lg font-semibold border border-vault-border rounded-vault-md focus:outline-none focus:border-vault-primary transition-colors"
                                />
                            ))}
                        </div>
                    </div>

                    <div className="bg-vault-bg/50 border border-vault-border rounded-vault-md py-2.5 px-3 text-center">
                        {secondsLeft > 0 ? (
                            <p className="text-vault-xs text-vault-text-muted">
                                Resend code in{" "}
                                <span className="font-semibold text-vault-text tabular-nums">
                                    {formattedTime}
                                </span>
                            </p>
                        ) : (
                            <button
                                type="button"
                                onClick={handleResend}
                                className="text-vault-xs font-semibold text-vault-link hover:text-vault-primary-light transition-colors cursor-pointer"
                            >
                                Resend verification code
                            </button>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                    >
                        <FiShield className="w-4 h-4 shrink-0" />
                        <span>Verify &amp; Continue</span>
                        <FiArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <Link
                        to="/login"
                        className="text-vault-xs font-medium text-vault-text-muted hover:text-vault-text transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                        <FiArrowLeft className="w-3.5 h-3.5 shrink-0" />
                        <span>Back to Sign In</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
