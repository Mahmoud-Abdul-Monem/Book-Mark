import { Link } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import { TfiEmail } from "react-icons/tfi";
import { FiArrowLeft, FiArrowRight, FiKey, FiSend } from "react-icons/fi";

export default function ForgetComponent() {
    const handleSubmit = (values) => {
        console.log(values);
    };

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
                    Forgot your password? Enter your email address and we&apos;ll send you a 6-digit verification code to reset it.
                </p>
            </div>

            <div className="w-full max-w-[440px] bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-5 sm:p-7">
                <Formik initialValues={{ email: "" }} onSubmit={handleSubmit}>
                    <Form className="flex flex-col gap-4">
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

                        <button
                            type="submit"
                            className="mt-1 w-full bg-vault-btn-primary text-vault-btn-primary-fg hover:opacity-95 transition-opacity py-2.5 px-4 rounded-vault-md text-vault-sm font-semibold flex justify-center items-center gap-2 cursor-pointer shadow-vault-sm"
                        >
                            <FiSend className="w-4 h-4 shrink-0" />
                            <span>Send Verification Code</span>
                            <FiArrowRight className="w-4 h-4 shrink-0" />
                        </button>
                    </Form>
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
