import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { NeonCard } from "@/components/shared";
import { mockProblemDetails } from "@/constants/mock-data";
import ProblemWorkspace from "./components/problem-workspace/problem-workspace";
import {
  findProblem,
  WORKSPACE_GRID_CLASSES,
} from "./components/problem-workspace/constants";

/** Every mock problem with workspace details is known ahead of time. */
export async function generateStaticParams() {
  return mockProblemDetails.map((problem) => ({
    problemId: String(problem.id),
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/problems/[problemId]">): Promise<Metadata> {
  const { problemId } = await params;
  const problem = findProblem(Number(problemId));
  if (problem) return { title: problem.title };

  const t = await getTranslations("ProblemWorkspace");
  return { title: t("notFoundTitle") };
}

/**
 * `params` is URL data, so it is read inside `<Suspense>`: the empty
 * three-column shell shows instantly on navigation while the problem streams in.
 */
export default function ProblemPage({
  params,
}: PageProps<"/problems/[problemId]">) {
  return (
    <Suspense fallback={<ProblemWorkspaceFallback />}>
      <ProblemContent params={params} />
    </Suspense>
  );
}

async function ProblemContent({
  params,
}: Pick<PageProps<"/problems/[problemId]">, "params">) {
  const { problemId } = await params;
  const problem = findProblem(Number(problemId));
  if (!problem) notFound();

  return <ProblemWorkspace problem={problem} />;
}

function ProblemWorkspaceFallback() {
  return (
    <div className={WORKSPACE_GRID_CLASSES} aria-busy="true">
      <NeonCard padding="none" className="min-h-[320px]" />
      <NeonCard padding="none" className="min-h-[640px] xl:min-h-0" />
      <div className="flex flex-col gap-4">
        <NeonCard padding="none" className="h-[240px]" />
        <NeonCard padding="none" className="min-h-[320px] flex-1" />
      </div>
    </div>
  );
}
