"use client";

import { useState, useRef, useEffect, Ref } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface AppHeaderProps {
  actions?: React.ReactNode;
  user?: { email: string; name?: string; avatarUrl?: string };
  courseCode?: string;
  /** Set by `AppShell`: where `AppPageHeader` renders a page's title/badge. */
  titleSlotRef?: Ref<HTMLDivElement>;
  /** Set by `AppShell`: where `AppPageHeader` renders a page's actions. */
  actionsSlotRef?: Ref<HTMLDivElement>;
}

export function AppHeader({
  actions,
  user,
  courseCode,
  titleSlotRef,
  actionsSlotRef,
}: AppHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("Header");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(event.target as Node)
      ) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className="fixed left-[88px] right-4 top-4 z-30 h-16 surface-card flex items-center justify-between px-6 bg-transparent backdrop-blur-md"
      role="banner"
    >
      <div className="flex items-center gap-4">
        {/* Page title slot; while empty, the breadcrumb below is shown. */}
        <div
          ref={titleSlotRef}
          className="peer flex items-center gap-4 empty:hidden"
        />
        <Breadcrumb className="hidden text-text-secondary font-mono peer-empty:block">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<a href="#">Courses</a>} />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink
                render={
                  <a href="#" className="text-accent-green">
                    {courseCode}
                  </a>
                }
              />
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="flex items-center gap-4">
        <div
          ref={actionsSlotRef}
          className="flex items-center gap-4 empty:hidden"
        />
        {actions}

        {user && (
          <div className="relative" ref={userMenuRef}>
            <button
              type="button"
              className="flex items-center gap-3 p-1 rounded-[8px] hover:bg-elevated transition-colors"
              onClick={() => setUserMenuOpen(!userMenuOpen)}
              aria-expanded={userMenuOpen}
              aria-haspopup="true"
            >
              <span className="hidden sm:block body-text text-text-secondary max-w-[160px] truncate">
                {user.email}
              </span>
              <Avatar aria-hidden="true">
                {user.avatarUrl && <AvatarImage src={user.avatarUrl} alt="" />}
                <AvatarFallback className="bg-linear-to-br from-accent-green to-accent-magenta" />
              </Avatar>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-text-muted hidden sm:block"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            {userMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 surface-card border border-border-default rounded-[12px] p-2 shadow-lg z-50 scrollbar-thin">
                <div className="px-2 py-2 border-b border-border-default">
                  <p className="body-text font-medium">
                    {user.name || user.email}
                  </p>
                  <p className="helper-text text-xs truncate">{user.email}</p>
                </div>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 px-3 py-2 rounded-[8px] body-text hover:bg-elevated transition-colors"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  {t("profile")}
                </Link>
                <Link
                  href="/settings"
                  className="flex items-center gap-2 px-3 py-2 rounded-[8px] body-text hover:bg-elevated transition-colors"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                  {t("settings")}
                </Link>
                <hr className="my-2 border-border-default" />
                <button
                  type="button"
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] body-text text-text-secondary hover:bg-elevated hover:text-text-primary transition-colors"
                  onClick={() => {
                    setUserMenuOpen(false);
                    router.push("/auth/logout");
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  {t("signOut")}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
