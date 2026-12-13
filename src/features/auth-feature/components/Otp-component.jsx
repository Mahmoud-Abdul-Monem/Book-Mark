import { Link } from "react-router-dom";
import { Formik, Form, ErrorMessage } from "formik";
import { TfiEmail } from "react-icons/tfi";
import {
    FiArrowLeft,
    FiArrowRight,
    FiLoader,
    FiRefreshCw,
    FiShield,
} from "react-icons/fi";
import { useOtpHook } from "@/features/auth-feature/hooks/Otp-hook";
import AuthAlert from "@/features/auth-feature/components/AuthAlert";
import OtpBoxes from "@/features/auth-feature/components/OtpBoxes";

export default function OtpComponent() {
    const {
        email,
        initialValues,
        validationSchema,
        handleSubmit,
        handleResend,
        isVerifying,
        isResending,
        errorMessage,
        successMessage,
        remainingAttempts,
        isBlocked,
        secondsLeft,
        formattedCountdown,
        canResend,
        digits,
        inputRefs,
        handleDigitChange,
        handleKeyDown,
        handlePaste,
    } = useOtpHook();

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
                    We sent a 4-digit verification code to your email. Enter it below to
                    verify your account.
                </p>
            </div>

            <div className="w-full max-w-[440px] bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-5 sm:p-7">
                <div className="flex items-center justify-between gap-2 bg-vault-bg/70 border border-vault-border rounded-vault-md px-3.5 py-2.5 mb-5">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <TfiEmail className="w-4 h-4 text-vault-placeholder shrink-0" />
                        <span className="text-vault-xs sm:text-vault-sm text-vault-text truncate">
                            {email || "No email provided"}
                        </span>
                    </div>
                    <Link
                        to="/register"
                        className="text-vault-xs font-medium text-vault-link hover:text-vault-primary-light transition-colors shrink-0"
                    >
                        Change
                    </Link>
                </div>

                <AuthAlert type="success" message={successMessage} />
                <AuthAlert type="error" message={errorMessage} />

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ setFieldValue, errors, touched }) => (
                        <Form className="flex flex-col gap-4" noValidate>
                            <OtpBoxes
                                label="4-Digit Verification Code"
                                digits={digits}
                                inputRefs={inputRefs}
                                handleDigitChange={handleDigitChange}
                                handleKeyDown={handleKeyDown}
                                handlePaste={handlePaste}
                                setFieldValue={setFieldValue}
                                hasError={Boolean(touched.otp && errors.otp)}
                            />
                            <ErrorMessage
                                name="email"
                                component="p"
                                className="text-vault-xs text-vault-destructive text-center"
                            />

                            <div className="bg-vault-bg/50 border border-vault-border rounded-vault-md py-2.5 px-3 text-center flex flex-col gap-1.5">
                                {isBlocked ? (
                                    <p className="text-vault-xs text-vault-destructive font-medium">
                                        Resend limit reached. Please try again in 1 hour.
                                    </p>
                                ) : secondsLeft > 0 ? (
                                    <p className="text-vault-xs text-vault-text-muted">
                                        Resend code in{" "}
                                        <span className="font-semibold text-vault-text tabular-nums">
                                            {formattedCountdown}
                                        </span>
                                    </p>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleResend}
                                        disabled={!canResend}
                                        className="inline-flex items-center justify-center gap-1.5 text-vault-xs font-semibold text-vault-link hover:text-vault-primary-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                    >
                                        <FiRefreshCw
                                            className={`w-3.5 h-3.5 ${
                                                isResending ? "animate-spin" : ""
                                            }`}
                                        />
                                        <span>
                                            {isResending
                                                ? "Sending new code..."
                                                : "Resend verification code"}
                                        </span>
                                    </button>
                                )}

                                <p className="text-[11px] text-vault-text-muted">
                                    Remaining resend attempts:{" "}
                                    <span className="font-semibold text-vault-text">
                                        {remainingAttempts}
                                    </span>{" "}
                                    / 5
                                </p>
                            </div>

                            <button
                                type="submit"
                                disabled={isVerifying || !email}
                                className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                            >
                                {isVerifying ? (
                                    <FiLoader className="w-4 h-4 shrink-0 animate-spin" />
                                ) : (
                                    <FiShield className="w-4 h-4 shrink-0" />
                                )}
                                <span>
                                    {isVerifying ? "Verifying..." : "Verify & Continue"}
                                </span>
                                {!isVerifying && (
                                    <FiArrowRight className="w-4 h-4 shrink-0" />
                                )}
                            </button>
                        </Form>
                    )}
                </Formik>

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
