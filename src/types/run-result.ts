import { ETestCaseStatus } from "@/types/status";

export interface ITestResult {
  testCaseId: number;
  status: ETestCaseStatus;
  /** Output of a failed test case. */
  received?: string;
  /** Runtime error message of a failed test case. */
  error?: string;
}

export interface IRunResult {
  runtimeMs: number;
  memoryMb: number;
  /** 1-based line the error points at; `null` when nothing failed there. */
  errorLine: number | null;
  testResults: ITestResult[];
}
