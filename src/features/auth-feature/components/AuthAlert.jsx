import { FiAlertCircle, FiCheckCircle } from "react-icons/fi";

export default function AuthAlert({ type = "error", message }) {
    if (!message) return null;

    const isSuccess = type === "success";

    return (
        <div
            role="alert"
            className={`mb-4 flex items-start gap-2.5 rounded-vault-md border px-3.5 py-2.5 text-vault-xs leading-relaxed ${
                isSuccess
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                    : "border-vault-destructive/40 bg-vault-destructive/10 text-vault-destructive"
            }`}
        >
            {isSuccess ? (
                <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
                <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{message}</span>
        </div>
    );
}
