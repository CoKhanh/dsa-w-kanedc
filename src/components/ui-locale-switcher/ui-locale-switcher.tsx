"use client";

import { useState, useTransition } from "react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { toast } from "sonner";
import { ESupportedDisplayLanguage } from "@/lib/i18n/constants";
import { changeUiLocaleAction } from "@/lib/i18n/actions/change-ui-locale-action/change-ui-locale-action";
import { getSavedUiLocale } from "@/lib/i18n/get-saved-ui-locale/get-saved-ui-locale";

export const CHANGE_UI_LOCALE_ERROR_TOAST_ID = "change-ui-locale-error";

const ITEMS: { code: ESupportedDisplayLanguage; icon: React.ReactNode }[] = [
  { code: ESupportedDisplayLanguage.ENGLISH, icon: <span>US</span> },
  { code: ESupportedDisplayLanguage.VIETNAMESE, icon: <span>VN</span> },
];

const ICONS = new Map(ITEMS.map((i) => [i.code, i.icon]));

function LanguagesIcon() {
  return <span aria-hidden>🌐</span>;
}

export function UiLocaleSwitcher() {
  const t = useTranslations("UiLocaleSwitcher");
  const locale = useLocale() as ESupportedDisplayLanguage;
  const format = useFormatter();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);

  async function handleChange(code: ESupportedDisplayLanguage) {
    try {
      await changeUiLocaleAction(code);
    } catch (error) {
      toast.error(t("changeError"), { id: CHANGE_UI_LOCALE_ERROR_TOAST_ID });
      console.error(error);
    }
  }

  return (
    <div>
      <button
        type="button"
        aria-label={t("ariaLabel")}
        onClick={() => setOpen((v) => !v)}
      >
        {ICONS.get(locale) ?? <LanguagesIcon />}
      </button>
      {open ? (
        <ul>
          {ITEMS.map((item) => (
            <li key={item.code}>
              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  const saved = getSavedUiLocale();
                  if (item.code === locale && item.code === saved) {
                    setOpen(false);
                    return;
                  }
                  startTransition(async () => {
                    await handleChange(item.code);
                    startTransition(() => setOpen(false));
                  });
                }}
              >
                {item.icon}{" "}
                {format.displayName(item.code, { type: "language" })}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
