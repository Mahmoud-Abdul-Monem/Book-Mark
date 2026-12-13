import { Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { TfiEmail, TfiLock } from "react-icons/tfi";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FiUser, FiUserPlus, FiArrowRight, FiLoader } from "react-icons/fi";
import { HiSparkles } from "react-icons/hi2";
import { useRegisterHook } from "@/features/auth-feature/hooks/Register-hook";
import AuthAlert from "@/features/auth-feature/components/AuthAlert";
import AuthField from "@/features/auth-feature/components/AuthField";

export default function RegisterComponent() {
    const {
        initialValues,
        validationSchema,
        handleSubmit,
        isPending,
        errorMessage,
    } = useRegisterHook();

    return (
        <div className="w-full flex flex-col items-center justify-center py-6 sm:py-8 px-4">
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7 max-w-[440px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/15 border border-vault-primary/30 text-vault-primary-light text-vault-2xs font-medium mb-3">
                    <HiSparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>Free Vault Account</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-vault-text tracking-tight">
                    Create your account
                </h1>
                <p className="mt-2 text-vault-xs sm:text-vault-sm text-vault-text-muted leading-relaxed">
                    Join LinkVault to store, tag, and organize all your essential
                    bookmarks in one secure vault.
                </p>
            </div>

            <div className="w-full max-w-[440px] bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-5 sm:p-7">
                <AuthAlert type="error" message={errorMessage} />

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ errors, touched }) => (
                        <Form className="flex flex-col gap-4" noValidate>
                            <AuthField
                                name="name"
                                label="Full Name"
                                placeholder="Sarah Connor"
                                icon={FiUser}
                                errors={errors}
                                touched={touched}
                            />

                            <AuthField
                                name="email"
                                label="Email Address"
                                type="email"
                                placeholder="you@domain.com"
                                icon={TfiEmail}
                                errors={errors}
                                touched={touched}
                            />

                            <AuthField
                                name="password"
                                label="Password"
                                type="password"
                                placeholder="At least 8 characters"
                                icon={TfiLock}
                                errors={errors}
                                touched={touched}
                            />

                            <AuthField
                                name="confirmPassword"
                                label="Confirm Password"
                                type="password"
                                placeholder="Repeat your password"
                                icon={TfiLock}
                                errors={errors}
                                touched={touched}
                            />

                            <div className="flex flex-col gap-1">
                                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none pt-0.5">
                                    <Field
                                        type="checkbox"
                                        name="agreeToTerms"
                                        className="w-4 h-4 shrink-0 rounded-vault-xs border border-vault-border bg-vault-bg accent-vault-primary cursor-pointer"
                                    />
                                    <span className="text-vault-xs text-vault-text-secondary">
                                        I agree to LinkVault&apos;s{" "}
                                        <Link
                                            to="/terms"
                                            className="underline text-vault-text hover:text-vault-link transition-colors"
                                        >
                                            Terms of Service
                                        </Link>{" "}
                                        and{" "}
                                        <Link
                                            to="/privacy"
                                            className="underline text-vault-text hover:text-vault-link transition-colors"
                                        >
                                            Privacy Policy
                                        </Link>
                                        .
                                    </span>
                                </label>
                                <ErrorMessage
                                    name="agreeToTerms"
                                    component="p"
                                    className="text-vault-xs text-vault-destructive"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isPending}
                                className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                            >
                                {isPending ? (
                                    <FiLoader className="w-4 h-4 shrink-0 animate-spin" />
                                ) : (
                                    <FiUserPlus className="w-4 h-4 shrink-0" />
                                )}
                                <span>
                                    {isPending ? "Creating Account..." : "Create Account"}
                                </span>
                            </button>
                        </Form>
                    )}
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
    );
}
