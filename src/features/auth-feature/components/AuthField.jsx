import { Field, ErrorMessage } from "formik";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useToggle } from "hookli";

export default function AuthField({
    name,
    id = name,
    label,
    type = "text",
    placeholder,
    icon: Icon,
    rightLabel,
    errors,
    touched,
}) {
    const [showPassword, togglePassword] = useToggle(false);
    const isPassword = type === "password";
    const hasError = Boolean(touched?.[name] && errors?.[name]);

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
                <label
                    htmlFor={id}
                    className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary"
                >
                    {label}
                </label>
                {rightLabel}
            </div>

            <div className="relative flex items-center">
                {Icon && (
                    <Icon className="w-4 h-4 text-vault-placeholder absolute left-3.5 pointer-events-none shrink-0" />
                )}
                <Field
                    name={name}
                    id={id}
                    type={isPassword && showPassword ? "text" : type}
                    placeholder={placeholder}
                    className={`w-full min-w-0 bg-vault-bg/70 text-vault-text placeholder:text-vault-placeholder border rounded-vault-md py-2.5 ${
                        Icon ? "pl-10" : "pl-3"
                    } ${
                        isPassword ? "pr-10" : "pr-3"
                    } text-vault-sm focus:outline-none transition-colors ${
                        hasError
                            ? "border-vault-destructive focus:border-vault-destructive"
                            : "border-vault-border focus:border-vault-primary"
                    }`}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={togglePassword}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 text-vault-text-muted hover:text-vault-text transition-colors cursor-pointer shrink-0"
                    >
                        {showPassword ? (
                            <FiEyeOff className="w-4 h-4" />
                        ) : (
                            <FiEye className="w-4 h-4" />
                        )}
                    </button>
                )}
            </div>

            <ErrorMessage
                name={name}
                component="p"
                className="text-vault-xs text-vault-destructive"
            />
        </div>
    );
}
