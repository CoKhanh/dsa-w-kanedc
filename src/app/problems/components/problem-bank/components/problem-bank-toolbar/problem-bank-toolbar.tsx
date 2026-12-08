"use client";

import { useTranslations } from "next-intl";
import { SearchIcon } from "lucide-react";
import { FilterPill, NeonCard, NeonInput } from "@/components/shared";
import { Separator } from "@/components/ui/separator";

export interface ProblemBankToolbarProps {
  searchQuery: string;
  onSearchQueryChange: (value: string) => void;
  courses: string[];
  /** `null` means "All Courses". */
  courseFilter: string | null;
  onCourseFilterChange: (course: string | null) => void;
}

export default function ProblemBankToolbar({
  searchQuery,
  onSearchQueryChange,
  courses,
  courseFilter,
  onCourseFilterChange,
}: ProblemBankToolbarProps) {
  const t = useTranslations("ProblemBank");

  const courseOptions = [
    { value: null, label: t("allCourses") },
    ...courses.map((code) => ({ value: code, label: code })),
  ];

  return (
    <NeonCard
      padding="none"
      className="flex flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center"
    >
      <div className="w-full shrink-0 lg:max-w-[400px]">
        <NeonInput
          type="search"
          aria-label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          value={searchQuery}
          onChange={(e) => onSearchQueryChange(e.target.value)}
          leftIcon={<SearchIcon className="size-4" strokeWidth={1.5} />}
        />
      </div>

      <Separator
        orientation="vertical"
        className="hidden h-6 w-px self-center bg-border-default lg:block"
      />

      <div
        role="group"
        aria-label={t("courseFilterLabel")}
        className="scrollbar-thin flex gap-2 overflow-x-auto pb-1 lg:pb-0"
      >
        {courseOptions.map((option) => (
          <FilterPill
            key={option.label}
            active={courseFilter === option.value}
            onClick={() => onCourseFilterChange(option.value)}
            className="shrink-0 normal-case"
          >
            {option.label}
          </FilterPill>
        ))}
      </div>
    </NeonCard>
  );
}
