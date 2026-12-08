"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { PlusIcon } from "lucide-react";
import { AppPageHeader, NeonBadge, NeonButton } from "@/components/shared";
import { mockBankProblems, mockCourseCodes } from "@/constants/mock-data";
import ProblemBankToolbar from "./components/problem-bank-toolbar/problem-bank-toolbar";
import ProblemBankTable from "./components/problem-bank-table/problem-bank-table";
import { formatProblemId } from "./constants";

export default function ProblemBank() {
  const t = useTranslations("ProblemBank");
  const [searchQuery, setSearchQuery] = useState("");
  /** `null` means "All Courses". */
  const [courseFilter, setCourseFilter] = useState<string | null>(null);

  const query = searchQuery.trim().toLowerCase();
  const filteredProblems = mockBankProblems.filter((problem) => {
    const matchesCourse =
      !courseFilter || problem.courses.includes(courseFilter);
    const matchesSearch =
      !query ||
      problem.title.toLowerCase().includes(query) ||
      formatProblemId(problem.id).includes(query) ||
      problem.tags.some((tag) => tag.toLowerCase().includes(query));
    return matchesCourse && matchesSearch;
  });

  return (
    <div className="flex min-h-[calc(100dvh-7rem)] flex-col gap-4">
      <AppPageHeader
        title={t("title")}
        badge={<NeonBadge variant="accent">{t("role")}</NeonBadge>}
        actions={
          <NeonButton size="sm">
            <PlusIcon data-icon="inline-start" />
            {t("createProblem")}
          </NeonButton>
        }
      />

      <ProblemBankToolbar
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        courses={mockCourseCodes}
        courseFilter={courseFilter}
        onCourseFilterChange={setCourseFilter}
      />

      <ProblemBankTable problems={filteredProblems} />
    </div>
  );
}
