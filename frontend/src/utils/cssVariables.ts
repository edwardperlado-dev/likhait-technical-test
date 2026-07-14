/**
 * Bootstraps COLORS as CSS custom properties so index.css can reference
 * them (e.g. var(--color-primary-p05)) without duplicating hex values.
 */

import { COLORS } from "../constants/colors";

export function applyColorCssVariables(
  obj: Record<string, unknown> = COLORS,
  prefix = "--color",
): void {
  Object.entries(obj).forEach(([key, value]) => {
    const varName = `${prefix}-${key}`;
    if (typeof value === "string") {
      document.documentElement.style.setProperty(varName, value);
    } else if (value && typeof value === "object") {
      applyColorCssVariables(value as Record<string, unknown>, varName);
    }
  });
}
