import { useState } from "react";
import { Link } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import { TfiEmail, TfiLock } from "react-icons/tfi";
import { FiCheckCircle, FiEye, FiEyeOff } from "react-icons/fi";

export default function ResetPasswordComponent() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = (values) => {
        console.log(values);
    };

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
                    Your identity has been verified. Create a new strong password for your vault.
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
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-medium shrink-0">
                        <FiCheckCircle className="w-3 h-3 shrink-0" />
                        <span>Verified</span>
                    </span>
                </div>

                <Formik
                    initialValues={{ password: "", confirmPassword: "" }}
                    onSubmit={handleSubmit}
                >
                    <Form className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="password"
                                className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary"
                            >
                                New Password
                            </label>
                            <div className="relative flex items-center">
                                <TfiLock className="w-4 h-4 text-vault-placeholder absolute left-3.5 pointer-events-none shrink-0" />
                                <Field
                                    name="password"
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="At least 8 characters"
                                    className="w-full min-w-0 bg-vault-bg/70 text-vault-text placeholder:text-vault-placeholder border border-vault-border rounded-vault-md py-2.5 pl-10 pr-10 text-vault-sm focus:outline-none focus:border-vault-primary transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 text-vault-text-muted hover:text-vault-text transition-colors cursor-pointer shrink-0"
                                >
                                    {showPassword ? (
                                        <FiEyeOff className="w-4 h-4" />
                                    ) : (
                                        <FiEye className="w-4 h-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="confirmPassword"
                                className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary"
                            >
                                Confirm New Password
                            </label>
                            <div className="relative flex items-center">
                                <TfiLock className="w-4 h-4 text-vault-placeholder absolute left-3.5 pointer-events-none shrink-0" />
                                <Field
                                    name="confirmPassword"
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Repeat your new password"
                                    className="w-full min-w-0 bg-vault-bg/70 text-vault-text placeholder:text-vault-placeholder border border-vault-border rounded-vault-md py-2.5 pl-10 pr-10 text-vault-sm focus:outline-none focus:border-vault-primary transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                                    aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                                    className="absolute right-3 text-vault-text-muted hover:text-vault-text transition-colors cursor-pointer shrink-0"
                                >
                                    {showConfirmPassword ? (
                                        <FiEyeOff className="w-4 h-4" />
                                    ) : (
                                        <FiEye className="w-4 h-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                        >
                            <FiCheckCircle className="w-4 h-4 shrink-0" />
                            <span>Reset Password</span>
                        </button>
                    </Form>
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
