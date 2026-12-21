export const crmVerifyOtpContent = {
  brandName: "LinkOnTap",
  badge: "Two-Step Verification",
  headline: "Verify your identity",
  subheadline:
    "We’ve sent a 6-digit verification code to your work email.",
  maskedEmail: "a***n@linkontap.com",
  codeLength: 6,
  submitLabel: "Verify Code",
  resendPrefix: "Didn’t receive the code?",
  resendLabel: "Resend code",
  resendCooldownSeconds: 30,
  resentConfirmation: "A new verification code has been sent (UI preview).",
  backToLoginLabel: "Back to sign in",
  invalidOtpError:
    "Incorrect verification code. Enter the 6-digit demo code below to preview the UI.",
  incompleteOtpError: "Please enter all 6 digits of your verification code.",
  successTitle: "Verification complete (UI preview)",
  successMessage:
    "Two-step verification succeeded. Your CRM dashboard route can be connected here.",
  demoOtp: {
    label: "Demo verification code",
    code: "123456",
  },
} as const;
