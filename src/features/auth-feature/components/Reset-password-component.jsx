import { Link } from "react-router-dom";
import { Formik, Form } from "formik";
import { TfiEmail, TfiLock } from "react-icons/tfi";
import { FiCheckCircle, FiLoader } from "react-icons/fi";
import { useResetPasswordHook } from "@/features/auth-feature/hooks/Reset-password-hook";
import AuthAlert from "@/features/auth-feature/components/AuthAlert";
import AuthField from "@/features/auth-feature/components/AuthField";
import OtpBoxes from "@/features/auth-feature/components/OtpBoxes";

export default function ResetPasswordComponent() {
    const {
        passedEmail,
        initialValues,
        validationSchema,
        handleSubmit,
        isPending,
        errorMessage,
        infoMessage,
        digits,
        inputRefs,
        handleDigitChange,
        handleKeyDown,
        handlePaste,
    } = useResetPasswordHook();

    return (
        <div className="w-full flex flex-col items-center justify-center py-6 sm:py-8 px-4">
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7 max-w-[440px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/15 border border-vault-primary/30 text-vault-primary-light text-vault-2xs font-medium mb-3">
                    <TfiLock className="w-3.5 h-3.5 shrink-0" />
                    <span>Secure Reset</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-vault-text tracking-tight">
                    Reset Your Password
                </h1>
                <p className="mt-2 text-vault-xs sm:text-vault-sm text-vault-text-muted leading-relaxed">
                    Enter the 4-digit code sent to your email and create a new strong
                    password for your vault.
                </p>
            </div>

            <div className="w-full max-w-[440px] bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-5 sm:p-7">
                {passedEmail && (
                    <div className="flex items-center justify-between gap-2 bg-vault-bg/70 border border-vault-border rounded-vault-md px-3.5 py-2.5 mb-5">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <TfiEmail className="w-4 h-4 text-vault-placeholder shrink-0" />
                            <span className="text-vault-xs sm:text-vault-sm text-vault-text truncate">
                                {passedEmail}
                            </span>
                        </div>
                        <Link
                            to="/forget-password"
                            className="text-vault-xs font-medium text-vault-link hover:text-vault-primary-light transition-colors shrink-0"
                        >
                            Change
                        </Link>
                    </div>
                )}

                <AuthAlert type="success" message={infoMessage} />
                <AuthAlert type="error" message={errorMessage} />

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ setFieldValue, errors, touched }) => (
                        <Form className="flex flex-col gap-4" noValidate>
                            {!passedEmail && (
                                <AuthField
                                    name="email"
                                    label="Email Address"
                                    type="email"
                                    placeholder="you@domain.com"
                                    icon={TfiEmail}
                                    errors={errors}
                                    touched={touched}
                                />
                            )}

                            <OtpBoxes
                                label="4-Digit Reset Code"
                                digits={digits}
                                inputRefs={inputRefs}
                                handleDigitChange={handleDigitChange}
                                handleKeyDown={handleKeyDown}
                                handlePaste={handlePaste}
                                setFieldValue={setFieldValue}
                                hasError={Boolean(touched.otp && errors.otp)}
                            />

                            <AuthField
                                name="newPassword"
                                label="New Password"
                                type="password"
                                placeholder="At least 8 characters"
                                icon={TfiLock}
                                errors={errors}
                                touched={touched}
                            />

                            <AuthField
                                name="confirmNewPassword"
                                label="Confirm New Password"
                                type="password"
                                placeholder="Repeat your new password"
                                icon={TfiLock}
                                errors={errors}
                                touched={touched}
                            />

                            <button
                                type="submit"
                                disabled={isPending}
                                className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                            >
                                {isPending ? (
                                    <FiLoader className="w-4 h-4 shrink-0 animate-spin" />
                                ) : (
                                    <FiCheckCircle className="w-4 h-4 shrink-0" />
                                )}
                                <span>
                                    {isPending ? "Resetting Password..." : "Reset Password"}
                                </span>
                            </button>
                        </Form>
                    )}
                </Formik>

                <p className="mt-6 text-center text-vault-xs text-vault-text-muted leading-relaxed">
                    Remembered your password?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-vault-text hover:text-vault-link transition-colors whitespace-nowrap"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
}
