/**
 * =========================================================
 * utils.ts
 * - Small helpers used throughout the app.
 * =========================================================
 */

export function cn(...classes: Array<string | undefined | false | null>) {
  return classes.filter(Boolean).join(" ");
}

export function toISODate(d: Date) {
  return d.toISOString();
}
