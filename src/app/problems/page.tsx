import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ProblemBank from "./components/problem-bank/problem-bank";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ProblemBank");
  return { title: t("title") };
}

export default function ProblemsPage() {
  return <ProblemBank />;
}
