"use client";

import { createContext, ReactNode, useContext } from "react";
import { createPortal } from "react-dom";

/**
 * DOM nodes inside `AppHeader` that a page can render into. The header lives
 * in the root layout, so pages reach it through these slots instead of props.
 */
export interface AppHeaderSlots {
  title: HTMLElement | null;
  actions: HTMLElement | null;
}

export const AppHeaderSlotsContext = createContext<AppHeaderSlots>({
  title: null,
  actions: null,
});

export interface AppPageHeaderProps {
  /** Rendered as the page `<h1>`. */
  title: ReactNode;
  /** Shown before the title, e.g. `<NeonBadge variant="accent">`. */
  badge?: ReactNode;
  /** Shown on the right of the header, before the user menu. */
  actions?: ReactNode;
}

/**
 * Renders a page's title, badge and actions into the app header. While a
 * page renders this, the header's default breadcrumb is hidden.
 */
export function AppPageHeader({ title, badge, actions }: AppPageHeaderProps) {
  const slots = useContext(AppHeaderSlotsContext);

  return (
    <>
      {slots.title &&
        createPortal(
          <>
            {badge}
            <h1 className="font-sans text-[28px] leading-none font-bold tracking-[-0.02em] text-text-primary">
              {title}
            </h1>
          </>,
          slots.title
        )}
      {slots.actions && actions && createPortal(actions, slots.actions)}
    </>
  );
}
