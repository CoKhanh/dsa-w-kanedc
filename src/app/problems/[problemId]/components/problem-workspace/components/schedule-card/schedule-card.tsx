"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { NeonCard } from "@/components/shared";
import { cn } from "@/lib/utils";
import { mockSchedule } from "@/constants/mock-data";
import { PANEL_HEADING_CLASSES } from "../../constants";

const days = Array.from(
  { length: mockSchedule.daysInMonth },
  (_, index) => index + 1
);

const eventDotClasses = {
  green: "bg-accent-green",
  magenta: "bg-accent-magenta",
};

export default function ScheduleCard() {
  const t = useTranslations("ProblemWorkspace.schedule");
  const headingId = useId();
  const markedDays: readonly number[] = mockSchedule.markedDays;

  return (
    <NeonCard
      padding="none"
      className="flex flex-col gap-4 p-5 xl:min-h-0 xl:flex-1 xl:overflow-y-auto"
      aria-labelledby={headingId}
      role="region"
    >
      <h2 id={headingId} className={PANEL_HEADING_CLASSES}>
        {t("title")}
      </h2>

      <ol aria-label={t("calendarLabel")} className="grid grid-cols-7 gap-1.5">
        {days.map((day) => {
          const isMarked = markedDays.includes(day);
          return (
            <li
              key={day}
              className={cn(
                "flex h-8 items-center justify-center rounded-badge border border-transparent bg-elevated text-[10px] font-medium text-text-primary",
                isMarked &&
                  "border-accent-green bg-transparent text-accent-green"
              )}
            >
              {day}
              {isMarked && <span className="sr-only">, {t("hasEvents")}</span>}
            </li>
          );
        })}
      </ol>

      <ul aria-label={t("eventsLabel")} className="flex flex-col gap-2">
        {mockSchedule.events.map((event) => (
          <li
            key={event.id}
            className="flex items-center gap-2 text-[11px] text-text-primary"
          >
            <span
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                eventDotClasses[event.tone]
              )}
              aria-hidden="true"
            />
            {t("event", { time: event.time, title: event.title })}
          </li>
        ))}
      </ul>
    </NeonCard>
  );
}
