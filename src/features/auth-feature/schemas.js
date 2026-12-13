import * as yup from "yup";

const PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const PASSWORD_MESSAGE =
    "Password must be at least 8 characters and include 1 uppercase, 1 lowercase, 1 number, and 1 special character (@$!%*?&).";

const OTP_REGEX = /^\d{4}$/;

export const loginSchema = yup.object({
    email: yup
        .string()
        .trim()
        .email("Please enter a valid email address.")
        .required("Email address is required."),
    password: yup.string().required("Password is required."),
    rememberMe: yup.boolean(),
});

export const registerSchema = yup.object({
    name: yup
        .string()
        .trim()
        .min(2, "Full name must be at least 2 characters.")
        .required("Full name is required."),
    email: yup
        .string()
        .trim()
        .email("Please enter a valid email address.")
        .required("Email address is required."),
    password: yup
        .string()
        .matches(PASSWORD_REGEX, PASSWORD_MESSAGE)
        .required("Password is required."),
    confirmPassword: yup
        .string()
        .oneOf([yup.ref("password")], "Passwords do not match.")
        .required("Please confirm your password."),
    agreeToTerms: yup
        .boolean()
        .oneOf([true], "You must agree to the Terms of Service and Privacy Policy."),
});

export const otpSchema = yup.object({
    email: yup
        .string()
        .trim()
        .email("Please enter a valid email address.")
        .required("Email address is required."),
    otp: yup
        .string()
        .matches(OTP_REGEX, "Please enter the complete 4-digit verification code.")
        .required("Verification code is required."),
});

export const forgetPasswordSchema = yup.object({
    email: yup
        .string()
        .trim()
        .email("Please enter a valid email address.")
        .required("Email address is required."),
});

export const resetPasswordSchema = yup.object({
    email: yup
        .string()
        .trim()
        .email("Please enter a valid email address.")
        .required("Email address is required."),
    otp: yup
        .string()
        .matches(OTP_REGEX, "Please enter the complete 4-digit reset code.")
        .required("Reset code is required."),
    newPassword: yup
        .string()
        .matches(PASSWORD_REGEX, PASSWORD_MESSAGE)
        .required("New password is required."),
    confirmNewPassword: yup
        .string()
        .oneOf([yup.ref("newPassword")], "Passwords do not match.")
        .required("Please confirm your new password."),
});
