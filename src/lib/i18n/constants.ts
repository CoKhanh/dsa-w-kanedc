export enum ESupportedDisplayLanguage {
  ENGLISH = "en",
  VIETNAMESE = "vi",
}

export const SUPPORTED_DISPLAY_LANGUAGES = Object.values(ESupportedDisplayLanguage);

export const DEFAULT_UI_LOCALE = ESupportedDisplayLanguage.ENGLISH;

export const UI_LOCALE_COOKIE = "uiLocale";

export const UI_LOCALE_COOKIE_OPTIONS = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax",
} as const;
