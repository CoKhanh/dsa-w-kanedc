import { mockBankProblems, mockProblemDetails } from "@/constants/mock-data";
import { EProgrammingLanguage } from "@/types/language";

type TProblemDetail = (typeof mockProblemDetails)[number];

export type TProblem = (typeof mockBankProblems)[number] & TProblemDetail;
export type TTestCase = TProblemDetail["testCases"][number];
export type { IRunResult as TRunResult } from "@/types/run-result";

/** Label shown in the language picker and the editor's file name. */
export const LANGUAGE_OPTIONS = [
  {
    value: EProgrammingLanguage.PYTHON,
    label: "Python 3.11",
    fileName: "main.py",
  },
  {
    value: EProgrammingLanguage.JAVASCRIPT,
    label: "JavaScript (Node 20)",
    fileName: "main.js",
  },
] as const;

/** Three columns (problem, editor, sidebar) filling the viewport on desktop. */
export const WORKSPACE_GRID_CLASSES =
  "flex flex-col gap-4 xl:grid xl:h-[calc(100dvh-7rem)] xl:grid-cols-[minmax(280px,340px)_minmax(0,1fr)_minmax(260px,300px)]";

/** Simulated time a run takes, until a real runner exists. */
export const MOCK_RUN_DELAY_MS = 900;

/** `42` → `042`, as in `PROBLEM_042`. */
export const padProblemId = (id: number) => String(id).padStart(3, "0");

/** Joins a bank problem with its workspace details; `undefined` if either is missing. */
export const findProblem = (id: number): TProblem | undefined => {
  const summary = mockBankProblems.find((problem) => problem.id === id);
  const detail = mockProblemDetails.find((problem) => problem.id === id);
  return summary && detail ? { ...summary, ...detail } : undefined;
};

/** Green panel heading, e.g. `PROBLEM_042`, `MAIN.PY`, `ASSESSMENTS`. */
export const PANEL_HEADING_CLASSES =
  "font-mono text-sm font-bold uppercase tracking-[0.02em] text-accent-green";

/** Grey sub-heading, e.g. `TEST CASES`. */
export const SUBHEADING_CLASSES =
  "text-[11px] font-bold uppercase tracking-[0.06em] text-text-secondary";
