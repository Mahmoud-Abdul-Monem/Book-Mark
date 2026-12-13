import { ErrorMessage } from "formik";

export default function OtpBoxes({
    label,
    digits,
    inputRefs,
    handleDigitChange,
    handleKeyDown,
    handlePaste,
    setFieldValue,
    hasError,
}) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-vault-2xs font-semibold uppercase tracking-wider text-vault-text-secondary text-center">
                {label}
            </label>
            <div
                className="grid grid-cols-4 gap-3 max-w-[260px] mx-auto w-full"
                onPaste={(e) => handlePaste(e, setFieldValue)}
            >
                {digits.map((digit, index) => (
                    <input
                        key={index}
                        ref={(el) => {
                            inputRefs.current[index] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={1}
                        value={digit}
                        onChange={(e) =>
                            handleDigitChange(index, e.target.value, setFieldValue)
                        }
                        onKeyDown={(e) => handleKeyDown(index, e, setFieldValue)}
                        aria-label={`Digit ${index + 1}`}
                        className={`w-full aspect-square bg-vault-bg/70 text-vault-text text-center text-lg font-semibold border rounded-vault-md focus:outline-none transition-colors ${
                            hasError
                                ? "border-vault-destructive focus:border-vault-destructive"
                                : "border-vault-border focus:border-vault-primary"
                        }`}
                    />
                ))}
            </div>
            <ErrorMessage
                name="otp"
                component="p"
                className="text-vault-xs text-vault-destructive text-center"
            />
        </div>
    );
}
