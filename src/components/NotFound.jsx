import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCompass } from "react-icons/fi";

export default function NotFound() {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const handleBack = () => {
        if (window.history.state?.idx > 0) {
            navigate(-1);
            return;
        }
        navigate("/", { replace: true });
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-vault-bg text-vault-text flex items-center justify-center px-4 py-10">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-vault-primary/10 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-center text-center max-w-md w-full">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-vault-pill bg-vault-surface border border-vault-border shadow-vault-sm text-vault-xs text-vault-text-muted mb-7 max-w-full">
                    <FiCompass className="w-3.5 h-3.5 text-vault-primary shrink-0" />
                    <span className="font-mono truncate max-w-[240px] sm:max-w-[320px]">
                        {pathname}
                    </span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-vault-text tabular-nums">
                        404
                    </h1>

                    <div
                        aria-hidden="true"
                        className="hidden sm:block h-11 w-px bg-vault-border"
                    />
                    <div
                        aria-hidden="true"
                        className="block sm:hidden w-12 h-px bg-vault-border"
                    />

                    <p className="text-sm sm:text-base font-medium text-vault-text-secondary">
                        This page could not be found.
                    </p>
                </div>

                <p className="mt-4 text-vault-xs sm:text-vault-sm text-vault-text-muted leading-relaxed max-w-sm">
                    The route you tried to open doesn&apos;t exist or may have been moved.
                </p>

                <div className="mt-8 flex justify-center">
                    <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-vault-md bg-vault-btn-primary text-vault-btn-primary-fg text-vault-sm font-semibold shadow-vault-sm hover:opacity-95 active:scale-[0.98] transition-all cursor-pointer"
                    >
                        <FiArrowLeft className="w-4 h-4 shrink-0" />
                        <span>Back</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
