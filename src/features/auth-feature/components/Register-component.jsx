import { useState } from "react";
import { Link } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import { TfiEmail, TfiLock } from "react-icons/tfi";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FiUser, FiUserPlus, FiEye, FiEyeOff, FiArrowRight } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";

export default function RegisterComponent() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = (values) => {
        console.log(values);
    };
    return (
        <div className='w-full flex flex-col items-center justify-center py-6 sm:py-8 px-4'>
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7 max-w-[440px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/15 border border-vault-primary/30 text-vault-primary-light text-vault-2xs font-medium mb-3">
                    <HiSparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Free Vault Account</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-vault-text tracking-tight">
                    Create your account
                </h1>
                <p className="mt-2 text-vault-xs sm:text-vault-sm text-vault-text-muted leading-relaxed">
                    Join LinkVault to store, tag, and organize all your essential bookmarks in one secure vault.
                </p>
            </div>

            <div className="w-full max-w-[440px] bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-5 sm:p-7">
                <Formik
                    initialValues={{
                        fullName: "",
                        email: "",
                        password: "",
                        confirmPassword: "",
                        agreeToTerms: false,
                    }}
                    onSubmit={handleSubmit}
                >
                    <Form className="flex flex-col gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="fullName"
                                className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary"
                            >
                                Full Name
                            </label>
                            <div className="relative flex items-center">
                                <FiUser className="w-4 h-4 text-vault-placeholder absolute left-3.5 pointer-events-none shrink-0" />
                                <Field
                                    name="fullName"
                                    id="fullName"
                                    type="text"
                                    placeholder="Sarah Connor"
                                    className="w-full min-w-0 bg-vault-bg/70 text-vault-text placeholder:text-vault-placeholder border border-vault-border rounded-vault-md py-2.5 pl-10 pr-3 text-vault-sm focus:outline-none focus:border-vault-primary transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="email"
                                className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary"
                            >
                                Email Address
                            </label>
                            <div className="relative flex items-center">
                                <TfiEmail className="w-4 h-4 text-vault-placeholder absolute left-3.5 pointer-events-none shrink-0" />
                                <Field
                                    name="email"
                                    id="email"
                                    type="email"
                                    placeholder="you@domain.com"
                                    className="w-full min-w-0 bg-vault-bg/70 text-vault-text placeholder:text-vault-placeholder border border-vault-border rounded-vault-md py-2.5 pl-10 pr-3 text-vault-sm focus:outline-none focus:border-vault-primary transition-colors"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label
                                htmlFor="password"
                                className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary"
                            >
                                Password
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
                                Confirm Password
                            </label>
                            <div className="relative flex items-center">
                                <TfiLock className="w-4 h-4 text-vault-placeholder absolute left-3.5 pointer-events-none shrink-0" />
                                <Field
                                    name="confirmPassword"
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Repeat your password"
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

                        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none pt-0.5">
                            <Field
                                type="checkbox"
                                name="agreeToTerms"
                                className="w-4 h-4 shrink-0 rounded-vault-xs border border-vault-border bg-vault-bg accent-vault-primary cursor-pointer"
                            />
                            <span className="text-vault-xs text-vault-text-secondary">
                                I agree to LinkVault&apos;s{" "}
                                <Link to="/terms" className="underline text-vault-text hover:text-vault-link transition-colors">
                                    Terms of Service
                                </Link>{" "}
                                and{" "}
                                <Link to="/privacy" className="underline text-vault-text hover:text-vault-link transition-colors">
                                    Privacy Policy
                                </Link>
                                .
                            </span>
                        </label>

                        <button
                            type="submit"
                            className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                        >
                            <FiUserPlus className="w-4 h-4 shrink-0" />
                            <span>Create Account</span>
                        </button>
                    </Form>
                </Formik>

                <div className="flex items-center justify-center gap-3 w-full my-5">
                    <div className="h-px bg-vault-border flex-1" />
                    <span className="text-[10px] font-medium tracking-widest uppercase text-vault-text-muted whitespace-nowrap">
                        OR SIGN UP WITH
                    </span>
                    <div className="h-px bg-vault-border flex-1" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 w-full">
                    <Link
                        to="/api/connect/google"
                        className="bg-vault-bg/80 hover:bg-vault-surface-raised text-vault-text border border-vault-border transition-colors flex justify-center items-center gap-2 py-2.5 px-3 rounded-vault-md whitespace-nowrap"
                    >
                        <FcGoogle className="w-4 h-4 shrink-0" />
                        <span className="text-vault-xs font-medium">Google</span>
                    </Link>

                    <Link
                        to="/api/connect/github"
                        className="bg-vault-bg/80 hover:bg-vault-surface-raised text-vault-text border border-vault-border transition-colors flex justify-center items-center gap-2 py-2.5 px-3 rounded-vault-md whitespace-nowrap"
                    >
                        <FaGithub className="w-4 h-4 shrink-0" />
                        <span className="text-vault-xs font-medium">GitHub</span>
                    </Link>
                </div>

                <p className="mt-6 text-center text-vault-xs text-vault-text-muted leading-relaxed">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-vault-text hover:text-vault-link transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                        <span>Sign In</span>
                        <FiArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                </p>
            </div>
        </div>
    )
}
