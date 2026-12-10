"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  NeonBadge,
  NeonButton,
  NeonCard,
  NeonTable,
  NeonTableBody,
  NeonTableCell,
  NeonTableHead,
  NeonTableHeader,
  NeonTableRow,
} from "@/components/shared";
import {
  DIFFICULTY_BADGE_VARIANT,
  formatProblemId,
  TBankProblem,
} from "../../constants";

export interface ProblemBankTableProps {
  problems: TBankProblem[];
}

const COLUMN_COUNT = 6;

export default function ProblemBankTable({ problems }: ProblemBankTableProps) {
  const t = useTranslations("ProblemBank");

  return (
    <NeonCard padding="none" className="flex-1 overflow-hidden">
      <NeonTable>
        <NeonTableHeader>
          <NeonTableRow>
            <NeonTableHead className="w-[80px]">
              {t("columns.id")}
            </NeonTableHead>
            <NeonTableHead>{t("columns.title")}</NeonTableHead>
            <NeonTableHead>{t("columns.tags")}</NeonTableHead>
            <NeonTableHead>{t("columns.difficulty")}</NeonTableHead>
            <NeonTableHead>{t("columns.points")}</NeonTableHead>
            <NeonTableHead className="w-[1%]">
              {t("columns.action")}
            </NeonTableHead>
          </NeonTableRow>
        </NeonTableHeader>
        <NeonTableBody>
          {problems.length === 0 ? (
            <NeonTableRow>
              <NeonTableCell
                colSpan={COLUMN_COUNT}
                className="h-24 text-center text-text-muted"
              >
                {t("empty")}
              </NeonTableCell>
            </NeonTableRow>
          ) : (
            problems.map((problem) => (
              // The title link is stretched over the row, so the whole row
              // opens the problem; the action button sits above it.
              <NeonTableRow key={problem.id} clickable className="relative">
                <NeonTableCell className="font-mono text-[13px] text-text-muted">
                  {formatProblemId(problem.id)}
                </NeonTableCell>
                <NeonTableCell className="text-[14px] font-semibold">
                  <Link
                    href={`/problems/${problem.id}`}
                    className="rounded-badge outline-none after:absolute after:inset-0 hover:text-accent-green focus-visible:ring-3 focus-visible:ring-accent-green-tint"
                  >
                    {problem.title}
                  </Link>
                </NeonTableCell>
                <NeonTableCell>
                  <div className="flex gap-1.5">
                    {problem.tags.map((tag) => (
                      <NeonBadge key={tag} variant="tag">
                        {tag}
                      </NeonBadge>
                    ))}
                  </div>
                </NeonTableCell>
                <NeonTableCell>
                  <NeonBadge
                    variant={DIFFICULTY_BADGE_VARIANT[problem.difficulty]}
                  >
                    {problem.difficulty}
                  </NeonBadge>
                </NeonTableCell>
                <NeonTableCell className="font-mono text-[15px] font-bold text-accent-magenta tabular-nums">
                  {t("points", { count: problem.points })}
                </NeonTableCell>
                <NeonTableCell>
                  <NeonButton
                    variant="outline-accent"
                    size="xs"
                    className="relative z-10"
                    aria-label={t("addToCourseLabel", {
                      title: problem.title,
                    })}
                  >
                    {t("addToCourse")}
                  </NeonButton>
                </NeonTableCell>
              </NeonTableRow>
            ))
          )}
        </NeonTableBody>
      </NeonTable>
    </NeonCard>
  );
}
