"use server";

import { cookies } from "next/headers";
import { hasLocale } from "next-intl";
import {
  SUPPORTED_DISPLAY_LANGUAGES,
  UI_LOCALE_COOKIE,
  UI_LOCALE_COOKIE_OPTIONS,
} from "@/lib/i18n/constants";

export async function changeUiLocaleAction(uiLocale: string): Promise<void> {
  if (!hasLocale(SUPPORTED_DISPLAY_LANGUAGES, uiLocale)) {
    throw new Error(`Unsupported display language: ${uiLocale}`);
  }
  const store = await cookies();
  store.set(UI_LOCALE_COOKIE, uiLocale, UI_LOCALE_COOKIE_OPTIONS);
}
