// Pure validation rules, no DOM: easy to read and to test.

export type Fault = {
  // Shown in the Operator ID readout
  code: string;
  // Shown under the field
  message: string;
};

export type Values = {
  callsign: string;
  email: string;
  password: string;
  confirm: string;
  terms: boolean;
};

const fault = (code: string, message: string): Fault => ({ code, message });

export const validateCallsign = ({ callsign }: Values) => {
  const value = callsign.trim();
  if (!value) return fault("Missing", "Enter a callsign");
  if (value.length < 3) return fault("Too short", "Use at least 3 characters");
  if (value.length > 20) return fault("Too long", "Use 20 characters or fewer");
  if (!/^[A-Za-z0-9_-]+$/.test(value))
    return fault("Bad character", "Use letters, numbers, _ or - only");
};

export const validateEmail = ({ email }: Values) => {
  const value = email.trim();
  if (!value) return fault("Missing", "Enter your email");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return fault("Malformed", "Enter a valid email, like you@example.com");
};

export const validatePassword = ({ password }: Values) => {
  if (!password) return fault("Missing", "Enter a password");
  if (password.length < 8) return fault("Too short", "Use at least 8 characters");
};

export const validateConfirm = ({ password, confirm }: Values) => {
  if (!confirm) return fault("Missing", "Confirm your password");
  if (confirm !== password) return fault("Mismatch", "Passwords don't match");
};

export const validateTerms = ({ terms }: Values) => {
  if (!terms) return fault("Required", "Accept the terms to continue");
};

export const STRENGTH_LABELS = ["", "Weak", "Fair", "Good", "Strong"];

// 0: empty, 1: Weak, 2: Fair, 3: Good, 4: Strong
export const passwordStrength = (password: string) => {
  if (!password) return 0;
  if (password.length < 8) return 1;
  const score = [
    password.length >= 8,
    password.length >= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
  return Math.min(score, 4);
};
