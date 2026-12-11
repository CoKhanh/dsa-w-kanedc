"use client";

import { useTranslations } from "next-intl";
import { NeonButton, NeonCard, NeonSelect } from "@/components/shared";
import { cn } from "@/lib/utils";
import { EProgrammingLanguage } from "@/types/language";
import CodeEditor from "../code-editor/code-editor";
import ExecutionConsole from "../execution-console/execution-console";
import {
  LANGUAGE_OPTIONS,
  PANEL_HEADING_CLASSES,
  TRunResult,
  TTestCase,
} from "../../constants";

export interface EditorPanelProps {
  language: EProgrammingLanguage;
  onLanguageChange: (language: EProgrammingLanguage) => void;
  starterCode: string;
  testCases: TTestCase[];
  isRunning: boolean;
  runResult: TRunResult | null;
  finishedAt: Date | null;
  onRun: () => void;
}

const selectOptions = LANGUAGE_OPTIONS.map(({ value, label }) => ({
  value,
  label,
}));

export default function EditorPanel({
  language,
  onLanguageChange,
  starterCode,
  testCases,
  isRunning,
  runResult,
  finishedAt,
  onRun,
}: EditorPanelProps) {
  const t = useTranslations("ProblemWorkspace");
  const { fileName } =
    LANGUAGE_OPTIONS.find((option) => option.value === language) ??
    LANGUAGE_OPTIONS[0];
  const hasRun = isRunning || runResult !== null;

  const handleLanguageChange = (value: string | null) => {
    const option = LANGUAGE_OPTIONS.find((item) => item.value === value);
    if (option) onLanguageChange(option.value);
  };

  return (
    <NeonCard
      padding="none"
      className="flex min-h-[640px] flex-col gap-4 p-5 xl:min-h-0"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className={PANEL_HEADING_CLASSES}>{fileName}</h2>
        <div className="flex items-center gap-3">
          <div className="shrink-0">
            <NeonSelect
              aria-label={t("language")}
              options={selectOptions}
              value={language}
              onValueChange={handleLanguageChange}
              disabled={isRunning}
              className="gap-1 rounded-[6px] border-border-hover bg-transparent px-2.5 py-1.5 text-[11px] font-bold md:text-[11px]"
            />
          </div>
          <NeonButton
            size="sm"
            loading={isRunning}
            onClick={onRun}
            className={cn(
              hasRun && "bg-accent-magenta-deep hover:bg-accent-magenta-deep"
            )}
          >
            {hasRun ? t("reRun") : t("runCode")}
          </NeonButton>
        </div>
      </div>

      <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-input border border-border-default bg-recessed">
        <CodeEditor
          path={fileName}
          defaultLanguage={language}
          defaultValue={starterCode}
          errorLine={runResult?.errorLine ?? null}
          loading={
            <span className="text-xs text-text-muted">
              {t("editorLoading")}
            </span>
          }
          options={{ ariaLabel: fileName }}
        />
        {!hasRun && (
          <svg
            className="pointer-events-none absolute right-4 bottom-4 size-24 text-border-default"
            viewBox="0 0 96 96"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <line x1="4" y1="92" x2="92" y2="4" />
            <line x1="24" y1="96" x2="96" y2="24" />
          </svg>
        )}
      </div>

      {hasRun && (
        <ExecutionConsole
          testCases={testCases}
          result={runResult}
          finishedAt={finishedAt}
        />
      )}
    </NeonCard>
  );
}
