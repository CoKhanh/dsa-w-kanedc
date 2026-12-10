"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { PlusIcon } from "lucide-react";
import { NeonBadge, NeonButton, NeonCard } from "@/components/shared";
import { cn } from "@/lib/utils";
import { mockAssessments } from "@/constants/mock-data";
import { EAssessmentStatus } from "@/types/status";
import { PANEL_HEADING_CLASSES } from "../../constants";

export default function AssessmentsCard() {
  const t = useTranslations("ProblemWorkspace.assessments");
  const headingId = useId();

  return (
    <NeonCard
      padding="none"
      className="flex shrink-0 flex-col gap-4 p-5"
      aria-labelledby={headingId}
      role="region"
    >
      <h2 id={headingId} className={PANEL_HEADING_CLASSES}>
        {t("title")}
      </h2>

      <ul className="flex flex-col gap-3">
        {mockAssessments.map((assessment) => {
          const isOverdue = assessment.overdueDays > 0;
          const statusLabel = t(`status.${assessment.status}`);

          return (
            <li
              key={assessment.id}
              className="flex items-start justify-between gap-3 rounded-input border border-border-hover px-4 py-3"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <p className="truncate text-[13px] font-semibold text-text-primary">
                  {assessment.title}
                </p>
                <p
                  className={cn(
                    "text-[10px]",
                    isOverdue ? "text-semantic-hard" : "text-text-muted"
                  )}
                >
                  {isOverdue
                    ? t("overdue", { days: assessment.overdueDays })
                    : t("due", { date: assessment.dueLabel })}
                </p>
              </div>
              {assessment.status === EAssessmentStatus.LOCKED ? (
                <NeonBadge variant="hard">{statusLabel}</NeonBadge>
              ) : (
                <span className="text-[10px] font-bold uppercase tracking-[0.06em] text-accent-green">
                  {statusLabel}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <NeonButton variant="outline-accent" size="sm" className="w-full">
        <PlusIcon data-icon="inline-start" />
        {t("createNew")}
      </NeonButton>
    </NeonCard>
  );
}
