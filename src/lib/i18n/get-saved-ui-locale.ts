import { UI_LOCALE_COOKIE } from "@/lib/i18n/constants";

export function getSavedUiLocale(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const row = document.cookie
    .split("; ")
    .find((r) => r.startsWith(`${UI_LOCALE_COOKIE}=`));
  return row ? decodeURIComponent(row.split("=")[1] ?? "") : undefined;
}
