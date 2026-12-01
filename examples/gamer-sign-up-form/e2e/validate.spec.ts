// Unit tests of the validation rules: no browser needed
import { test, expect } from "@playwright/test";
import {
  type Values,
  passwordStrength,
  validateCallsign,
  validateConfirm,
  validateEmail,
  validatePassword,
  validateTerms,
} from "../src/validate";

const values = (v: Partial<Values>): Values => ({
  callsign: "",
  email: "",
  password: "",
  confirm: "",
  terms: false,
  ...v,
});

test("password strength", () => {
  expect(passwordStrength("")).toBe(0);
  expect(passwordStrength("Ab1!")).toBe(1); // under 8 characters
  expect(passwordStrength("neoncore")).toBe(1);
  expect(passwordStrength("neoncore99")).toBe(2);
  expect(passwordStrength("Neoncore99")).toBe(3);
  expect(passwordStrength("Tr4nsm1t!Nexus")).toBe(4);
});

test("callsign", () => {
  const code = (callsign: string) => validateCallsign(values({ callsign }))?.code;
  expect(code("")).toBe("Missing");
  expect(code("   ")).toBe("Missing");
  expect(code("ab")).toBe("Too short");
  expect(code(" ab ")).toBe("Too short");
  expect(code("a".repeat(20))).toBeUndefined();
  expect(code("a".repeat(21))).toBe("Too long");
  expect(code("Vortex_07")).toBeUndefined();
  expect(code("x-y")).toBeUndefined();
  expect(code("vortex.07")).toBe("Bad character");
});

test("email", () => {
  const code = (email: string) => validateEmail(values({ email }))?.code;
  expect(code("")).toBe("Missing");
  expect(code("operator@")).toBe("Malformed");
  expect(code("operator@neoncore")).toBe("Malformed");
  expect(code("a b@neoncore.gg")).toBe("Malformed");
  expect(code("operator@neoncore.gg")).toBeUndefined();
});

test("password, confirm and terms", () => {
  expect(validatePassword(values({}))?.code).toBe("Missing");
  expect(validatePassword(values({ password: "1234567" }))?.code).toBe("Too short");
  expect(validatePassword(values({ password: "12345678" }))).toBeUndefined();
  expect(validateConfirm(values({ password: "12345678" }))?.code).toBe("Missing");
  expect(validateConfirm(values({ password: "12345678", confirm: "1234567" }))?.code).toBe(
    "Mismatch",
  );
  expect(validateConfirm(values({ password: "12345678", confirm: "12345678" }))).toBeUndefined();
  expect(validateTerms(values({}))?.code).toBe("Required");
  expect(validateTerms(values({ terms: true }))).toBeUndefined();
});
