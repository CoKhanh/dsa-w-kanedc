"use client";

import { useEffect, useRef, useState } from "react";
import { EProgrammingLanguage } from "@/types/language";
import AssessmentsCard from "./components/assessments-card/assessments-card";
import EditorPanel from "./components/editor-panel/editor-panel";
import ProblemPanel from "./components/problem-panel/problem-panel";
import ScheduleCard from "./components/schedule-card/schedule-card";
import {
  MOCK_RUN_DELAY_MS,
  TProblem,
  TRunResult,
  WORKSPACE_GRID_CLASSES,
} from "./constants";

export interface ProblemWorkspaceProps {
  problem: TProblem;
}

export default function ProblemWorkspace({ problem }: ProblemWorkspaceProps) {
  const [language, setLanguage] = useState(EProgrammingLanguage.PYTHON);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<TRunResult | null>(null);
  const [finishedAt, setFinishedAt] = useState<Date | null>(null);
  const runTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(runTimerRef.current), []);

  // Until a real runner exists, a run returns the mock result after a delay.
  const handleRun = () => {
    clearTimeout(runTimerRef.current);
    setIsRunning(true);
    setRunResult(null);
    runTimerRef.current = setTimeout(() => {
      setRunResult(problem.runResults[language]);
      setFinishedAt(new Date());
      setIsRunning(false);
    }, MOCK_RUN_DELAY_MS);
  };

  // A result belongs to the code of one language, so switching clears it.
  const handleLanguageChange = (nextLanguage: EProgrammingLanguage) => {
    clearTimeout(runTimerRef.current);
    setLanguage(nextLanguage);
    setIsRunning(false);
    setRunResult(null);
  };

  const testCases = problem.testCases.map((testCase) => ({
    ...testCase,
    status:
      runResult?.testResults.find(
        ({ testCaseId }) => testCaseId === testCase.id
      )?.status ?? testCase.status,
  }));

  return (
    <div className={WORKSPACE_GRID_CLASSES}>
      <ProblemPanel problem={problem} testCases={testCases} />

      <EditorPanel
        language={language}
        onLanguageChange={handleLanguageChange}
        starterCode={problem.starterCode[language]}
        testCases={problem.testCases}
        isRunning={isRunning}
        runResult={runResult}
        finishedAt={finishedAt}
        onRun={handleRun}
      />

      <div className="flex flex-col gap-4 xl:min-h-0">
        <AssessmentsCard />
        <ScheduleCard />
      </div>
    </div>
  );
}
