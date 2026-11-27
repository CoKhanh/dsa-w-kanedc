import { cookies, headers } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import {
  ESupportedDisplayLanguage,
  SUPPORTED_DISPLAY_LANGUAGES,
  UI_LOCALE_COOKIE,
} from "@/lib/i18n/constants";
import { resolveUiLocale } from "@/lib/i18n/resolve-ui-locale/resolve-ui-locale";

export default getRequestConfig(async () => {
  const [cookieStore, headerStore] = await Promise.all([cookies(), headers()]);
  const locale = resolveUiLocale({
    cookie: cookieStore.get(UI_LOCALE_COOKIE)?.value,
    acceptLanguage: headerStore.get("accept-language"),
  });
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});

declare module "next-intl" {
  interface AppConfig {
    Locale: ESupportedDisplayLanguage;
    Messages: typeof import("../../messages/en.json");
  }
}
