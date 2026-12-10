"use client";

import { useId } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { CheckIcon, XIcon } from "lucide-react";
import { ETestCaseStatus } from "@/types/status";
import { SUBHEADING_CLASSES, TRunResult, TTestCase } from "../../constants";

export interface ExecutionConsoleProps {
  testCases: TTestCase[];
  /** `null` while the run is in progress. */
  result: TRunResult | null;
  finishedAt: Date | null;
}

export default function ExecutionConsole({
  testCases,
  result,
  finishedAt,
}: ExecutionConsoleProps) {
  const t = useTranslations("ProblemWorkspace.console");
  const format = useFormatter();
  const headingId = useId();

  const failedCount =
    result?.testResults.filter(
      (testResult) => testResult.status === ETestCaseStatus.FAIL
    ).length ?? 0;

  return (
    <section
      aria-labelledby={headingId}
      className="flex shrink-0 flex-col overflow-hidden rounded-input border border-border-default bg-recessed font-mono text-xs"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border-default px-4 py-2.5">
        <h3 id={headingId} className={SUBHEADING_CLASSES}>
          {t("title")}
        </h3>
        {result &&
          (failedCount > 0 ? (
            <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-semantic-hard">
              <span
                className="size-1.5 rounded-full bg-semantic-hard"
                aria-hidden="true"
              />
              {t("errors", { count: failedCount })}
            </span>
          ) : (
            <span className="text-[11px] font-bold uppercase text-accent-green">
              {t("allPassed")}
            </span>
          ))}
      </div>

      <div
        className="flex max-h-[220px] flex-col gap-1 overflow-y-auto px-4 py-3"
        aria-live="polite"
      >
        <p className="text-text-muted">{t("running")}</p>
        {result?.testResults.map((testResult) => {
          const testCase = testCases.find(
            ({ id }) => id === testResult.testCaseId
          );
          if (!testCase) return null;

          if (testResult.status !== ETestCaseStatus.FAIL) {
            return (
              <p
                key={testCase.id}
                className="flex items-center gap-1.5 text-accent-green"
              >
                <CheckIcon className="size-3" aria-hidden="true" />
                {t("passed", { id: testCase.id })}
              </p>
            );
          }

          return (
            <div
              key={testCase.id}
              className="mt-2 flex flex-col gap-1 rounded-input border border-semantic-hard/40 bg-semantic-hard/5 px-3 py-2.5"
            >
              <p className="flex items-center gap-1.5 font-bold text-semantic-hard">
                <XIcon className="size-3" aria-hidden="true" />
                {t("failed", { id: testCase.id, input: testCase.input })}
              </p>
              <p className="text-text-secondary">
                {t("expected")}
                <span className="ml-3 text-accent-green">
                  {testCase.expected}
                </span>
              </p>
              <p className="text-text-secondary">
                {t("received")}
                <span className="ml-3 text-semantic-hard">
                  {testResult.received}
                </span>
              </p>
              {testResult.error && (
                <p className="mt-2 text-text-muted italic">
                  {testResult.error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {result && finishedAt && (
        <div className="flex items-center justify-between gap-3 border-t border-border-default px-4 py-2.5 text-[11px] text-text-muted">
          <div className="flex gap-4">
            <span>
              {t("runtime")}{" "}
              <span className="font-semibold text-text-primary">
                {t("runtimeValue", { value: result.runtimeMs })}
              </span>
            </span>
            <span>
              {t("memory")}{" "}
              <span className="font-semibold text-text-primary">
                {t("memoryValue", { value: result.memoryMb })}
              </span>
            </span>
          </div>
          <span>
            {t("finished")}{" "}
            <time
              dateTime={finishedAt.toISOString()}
              className="font-semibold text-text-primary"
            >
              {format.dateTime(finishedAt, {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hourCycle: "h23",
              })}
            </time>
          </span>
        </div>
      )}
    </section>
  );
}
