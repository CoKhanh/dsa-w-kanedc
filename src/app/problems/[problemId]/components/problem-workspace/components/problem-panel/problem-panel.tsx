"use client";

import { useTranslations } from "next-intl";
import { NeonCard } from "@/components/shared";
import TestCaseList from "../test-case-list/test-case-list";
import {
  padProblemId,
  PANEL_HEADING_CLASSES,
  TProblem,
  TTestCase,
} from "../../constants";

export interface ProblemPanelProps {
  problem: TProblem;
  /** Test cases with their latest status (from the last run, if any). */
  testCases: TTestCase[];
}

/** Splits text on backticks: odd parts are rendered as inline code. */
const renderInlineCode = (text: string) =>
  text.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono font-semibold text-accent-green">
        {part}
      </code>
    ) : (
      part
    )
  );

export default function ProblemPanel({
  problem,
  testCases,
}: ProblemPanelProps) {
  const t = useTranslations("ProblemWorkspace");

  return (
    <NeonCard
      padding="none"
      className="flex flex-col gap-0 p-5 xl:min-h-0 xl:overflow-y-auto"
    >
      <div className="flex items-center justify-between gap-3">
        <p className={PANEL_HEADING_CLASSES}>
          {t("problemCode", { id: padProblemId(problem.id) })}
        </p>
        <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-text-secondary">
          {problem.difficulty}
        </span>
      </div>

      <h1 className="mt-4 text-lg font-bold text-text-primary">
        {problem.title}
      </h1>
      <p className="mt-3 text-[13px] leading-relaxed text-text-secondary">
        {renderInlineCode(problem.description)}
      </p>

      <TestCaseList testCases={testCases} className="mt-auto pt-8" />
    </NeonCard>
  );
}
