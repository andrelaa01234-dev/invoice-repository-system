import { VALIDATION } from "@shared/constants/ValidationConstants";

export const isEmail = (s?: string) => !!s && VALIDATION.EMAIL_REGEX.test(s);

export const isISODate = (s?: string) => {
  if (!s) return false;
  const d = Date.parse(s);
  return !isNaN(d);
};

export const clampString = (s: string | undefined, max = VALIDATION.MAX_DESCRIPTION_LENGTH) =>
  (s || "").slice(0, max);
