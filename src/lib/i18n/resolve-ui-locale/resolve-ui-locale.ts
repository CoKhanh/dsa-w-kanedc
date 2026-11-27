import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { hasLocale } from "next-intl";
import {
  DEFAULT_UI_LOCALE,
  SUPPORTED_DISPLAY_LANGUAGES,
  type ESupportedDisplayLanguage,
} from "../constants";

export function resolveUiLocale({
  cookie,
  acceptLanguage,
}: {
  cookie?: string;
  acceptLanguage?: string | null;
}): ESupportedDisplayLanguage {
  if (cookie && hasLocale(SUPPORTED_DISPLAY_LANGUAGES, cookie)) {
    return cookie as ESupportedDisplayLanguage;
  }

  if (!acceptLanguage) return DEFAULT_UI_LOCALE;

  let requested: string[];
  try {
    requested = new Negotiator({
      headers: { "accept-language": acceptLanguage },
    }).languages();
  } catch {
    return DEFAULT_UI_LOCALE;
  }

  const filtered = requested.filter((tag) => {
    try {
      Intl.getCanonicalLocales(tag);
      return true;
    } catch {
      return false;
    }
  });

  if (filtered.length === 0) return DEFAULT_UI_LOCALE;

  try {
    const result = match(
      filtered,
      SUPPORTED_DISPLAY_LANGUAGES,
      DEFAULT_UI_LOCALE,
      { algorithm: "lookup" }
    );
    if (hasLocale(SUPPORTED_DISPLAY_LANGUAGES, result)) {
      return result as ESupportedDisplayLanguage;
    }
  } catch {
    // fall through
  }
  return DEFAULT_UI_LOCALE;
}
