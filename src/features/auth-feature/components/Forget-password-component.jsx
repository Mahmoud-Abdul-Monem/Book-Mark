import { Link } from "react-router-dom";
import { Formik, Form } from "formik";
import { TfiEmail } from "react-icons/tfi";
import {
    FiArrowLeft,
    FiArrowRight,
    FiKey,
    FiLoader,
    FiSend,
} from "react-icons/fi";
import { useForgetPasswordHook } from "@/features/auth-feature/hooks/Forget-password-hook";
import AuthAlert from "@/features/auth-feature/components/AuthAlert";
import AuthField from "@/features/auth-feature/components/AuthField";

export default function ForgetComponent() {
    const {
        initialValues,
        validationSchema,
        handleSubmit,
        isPending,
        errorMessage,
    } = useForgetPasswordHook();

    return (
        <div className="w-full flex flex-col items-center justify-center py-6 sm:py-8 px-4">
            <div className="flex flex-col items-center text-center mb-6 sm:mb-7 max-w-[440px]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-vault-primary/15 border border-vault-primary/30 text-vault-primary-light text-vault-2xs font-medium mb-3">
                    <FiKey className="w-3.5 h-3.5 shrink-0" />
                    <span>Account Recovery</span>
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-vault-text tracking-tight">
                    Reset your password
                </h1>
                <p className="mt-2 text-vault-xs sm:text-vault-sm text-vault-text-muted leading-relaxed">
                    Forgot your password? Enter your email address and we&apos;ll send
                    you a 4-digit verification code to reset it.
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
                                name="email"
                                label="Email Address"
                                type="email"
                                placeholder="you@domain.com"
                                icon={TfiEmail}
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
                                    <FiSend className="w-4 h-4 shrink-0" />
                                )}
                                <span>
                                    {isPending ? "Sending Code..." : "Send Verification Code"}
                                </span>
                                {!isPending && (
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
