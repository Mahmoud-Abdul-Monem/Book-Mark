import { Link } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import { TfiEmail, TfiLock } from "react-icons/tfi";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { FiLogIn, FiShield, FiLoader } from "react-icons/fi";
import { useLoginHook } from "@/features/auth-feature/hooks/Login-hook";
import AuthAlert from "@/features/auth-feature/components/AuthAlert";
import AuthField from "@/features/auth-feature/components/AuthField";

export default function LoginComponent() {
    const {
        initialValues,
        validationSchema,
        handleSubmit,
        isPending,
        errorMessage,
        infoMessage,
    } = useLoginHook();

    return (
        <div className="w-full flex flex-col items-center justify-center py-6 sm:py-8 px-4">
            <div className="flex flex-col items-center text-center mb-5 sm:mb-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-vault-pill bg-vault-pill border border-vault-pill-border text-vault-pill-fg text-vault-xs font-medium mb-3">
                    <FiShield className="w-3.5 h-3.5 text-vault-primary shrink-0" />
                    <span>Secure Sign In</span>
                </div>

                <h1 className="font-extrabold text-2xl sm:text-vault-2xl text-vault-text tracking-tight">
                    Welcome back
                </h1>

                <p className="mt-1.5 max-w-md text-xs sm:text-vault-sm text-vault-text-muted leading-relaxed px-2">
                    Sign in to your LinkVault account to access your saved links and
                    collections.
                </p>
            </div>

            <div className="w-full max-w-[440px] bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-5 sm:p-7">
                <AuthAlert type="success" message={infoMessage} />
                <AuthAlert type="error" message={errorMessage} />

                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                >
                    {({ errors, touched }) => (
                        <Form className="flex flex-col gap-4" noValidate>
                            <AuthField
                                name="email"
                                label="Email Address"
                                type="email"
                                placeholder="you@example.com"
                                icon={TfiEmail}
                                errors={errors}
                                touched={touched}
                            />

                            <AuthField
                                name="password"
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                icon={TfiLock}
                                rightLabel={
                                    <Link
                                        to="/forget-password"
                                        className="text-vault-xs font-medium text-vault-link hover:text-vault-primary-light transition-colors whitespace-nowrap shrink-0"
                                    >
                                        Forgot password?
                                    </Link>
                                }
                                errors={errors}
                                touched={touched}
                            />

                            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none pt-0.5">
                                <Field
                                    type="checkbox"
                                    name="rememberMe"
                                    className="w-4 h-4 shrink-0 rounded-vault-xs border border-vault-border bg-vault-bg accent-vault-primary cursor-pointer"
                                />
                                <span className="text-vault-xs text-vault-text-secondary">
                                    Remember me on this device
                                </span>
                            </label>

                            <button
                                type="submit"
                                disabled={isPending}
                                className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                            >
                                {isPending ? (
                                    <FiLoader className="w-4 h-4 shrink-0 animate-spin" />
                                ) : (
                                    <FiLogIn className="w-4 h-4 shrink-0" />
                                )}
                                <span>{isPending ? "Signing In..." : "Sign In"}</span>
                            </button>
                        </Form>
                    )}
                </Formik>

                <div className="flex items-center justify-center gap-3 w-full my-5">
                    <div className="h-px bg-vault-border flex-1" />
                    <span className="text-[10px] font-medium tracking-widest uppercase text-vault-text-muted whitespace-nowrap">
                        OR CONTINUE WITH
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
                    Don&apos;t have an account?{" "}
                    <Link
                        to="/register"
                        className="font-semibold text-vault-text hover:text-vault-link transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                    >
                        <span>Create one now</span>
                    </Link>
                </p>
            </div>
        </div>
    );
}
