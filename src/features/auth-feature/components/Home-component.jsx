import { FiCheckCircle, FiLoader, FiLogOut, FiShield, FiUser } from "react-icons/fi";
import { useProfileHook } from "@/features/auth-feature/hooks/Profile-hook";
import AuthAlert from "@/features/auth-feature/components/AuthAlert";

export default function HomeComponent() {
    const { user, isLoading, isError, errorMessage, refetch, logout } =
        useProfileHook();

    return (
        <div className="min-h-screen w-full bg-vault-bg flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-lg bg-vault-surface border border-vault-border rounded-vault-xl shadow-vault-card p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-vault-border">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-vault-md bg-vault-primary/15 border border-vault-primary/30 flex items-center justify-center text-vault-primary">
                            <FiShield className="w-5 h-5" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-vault-text">
                                LinkVault Dashboard
                            </h1>
                            <p className="text-vault-xs text-vault-text-muted">
                                Protected authenticated session
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={logout}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-vault-md border border-vault-border bg-vault-bg/80 hover:bg-vault-surface-raised text-vault-xs font-semibold text-vault-text transition-colors cursor-pointer"
                    >
                        <FiLogOut className="w-3.5 h-3.5" />
                        <span>Logout</span>
                    </button>
                </div>

                <div className="pt-6">
                    {isLoading && (
                        <div className="flex items-center justify-center gap-2 py-8 text-vault-sm text-vault-text-muted">
                            <FiLoader className="w-4 h-4 animate-spin" />
                            <span>Loading your profile...</span>
                        </div>
                    )}

                    {isError && (
                        <div className="space-y-3">
                            <AuthAlert type="error" message={errorMessage} />
                            <button
                                type="button"
                                onClick={() => refetch()}
                                className="px-4 py-2 rounded-vault-md bg-vault-btn-primary text-vault-btn-primary-fg text-vault-xs font-semibold cursor-pointer"
                            >
                                Retry
                            </button>
                        </div>
                    )}

                    {user && (
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 p-4 rounded-vault-lg bg-vault-bg/70 border border-vault-border">
                                <div className="w-11 h-11 rounded-full bg-vault-primary/15 border border-vault-primary/30 flex items-center justify-center text-vault-primary shrink-0">
                                    <FiUser className="w-5 h-5" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-vault-base font-semibold text-vault-text truncate">
                                        {user.name}
                                    </p>
                                    <p className="text-vault-xs text-vault-text-muted truncate">
                                        {user.email}
                                    </p>
                                </div>
                                {user.isVerified && (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 text-[11px] font-medium shrink-0">
                                        <FiCheckCircle className="w-3 h-3" />
                                        <span>Verified</span>
                                    </span>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-vault-xs">
                                <div className="p-3 rounded-vault-md bg-vault-bg/50 border border-vault-border">
                                    <span className="text-vault-text-muted block mb-0.5">
                                        Auth Provider
                                    </span>
                                    <span className="font-semibold text-vault-text capitalize">
                                        {user.authProvider || "local"}
                                    </span>
                                </div>
                                <div className="p-3 rounded-vault-md bg-vault-bg/50 border border-vault-border">
                                    <span className="text-vault-text-muted block mb-0.5">
                                        Account Status
                                    </span>
                                    <span className="font-semibold text-vault-text">
                                        {user.isVerified ? "Active" : "Pending"}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
