"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { CheckIcon, MinusIcon, XIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { ETestCaseStatus } from "@/types/status";
import { SUBHEADING_CLASSES, TTestCase } from "../../constants";

export interface TestCaseListProps {
  testCases: TTestCase[];
  className?: string;
}

const STATUS_ICONS = {
  [ETestCaseStatus.PASS]: CheckIcon,
  [ETestCaseStatus.FAIL]: XIcon,
  [ETestCaseStatus.PENDING]: MinusIcon,
};

const statusClasses = {
  [ETestCaseStatus.PASS]: "text-accent-green",
  [ETestCaseStatus.FAIL]: "text-semantic-hard",
  [ETestCaseStatus.PENDING]: "text-text-muted",
};

export default function TestCaseList({
  testCases,
  className,
}: TestCaseListProps) {
  const t = useTranslations("ProblemWorkspace");
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("flex flex-col gap-3", className)}
    >
      <h2 id={headingId} className={SUBHEADING_CLASSES}>
        {t("testCases")}
      </h2>
      <ul className="flex flex-col gap-2.5">
        {testCases.map((testCase) => {
          const StatusIcon = STATUS_ICONS[testCase.status];
          return (
            <li
              key={testCase.id}
              className={cn(
                "flex items-center justify-between gap-3 rounded-input border border-border-hover px-4 py-2.5",
                testCase.status === ETestCaseStatus.FAIL &&
                  "border-semantic-hard"
              )}
            >
              <span className="truncate text-[13px] font-semibold text-text-primary">
                {t("testCaseInput", { input: testCase.input })}
              </span>
              <span
                className={cn(
                  "flex shrink-0 items-center gap-1 text-[13px] uppercase",
                  statusClasses[testCase.status]
                )}
              >
                <StatusIcon className="size-3.5" aria-hidden="true" />
                {t(`testCaseStatus.${testCase.status}`)}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
