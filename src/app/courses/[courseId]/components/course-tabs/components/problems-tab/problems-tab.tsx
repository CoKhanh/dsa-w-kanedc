"use client";

import { useState, useMemo } from "react";
import {
  NeonCard,
  NeonButton,
  NeonBadge,
  FilterPill,
  NeonTable,
  NeonTableHeader,
  NeonTableBody,
  NeonTableRow,
  NeonTableHead,
  NeonTableCell,
  NeonInput,
  NeonSelect,
} from "@/components/shared";
import { cn } from "@/lib/utils";
import { mockProblems } from "@/constants/mock-data";
import { EDifficulty } from "@/types/difficulty";
import { EDirection } from "@/types/direction";
import { EProblemStatus } from "@/types/status";
import { TabsContent } from "@/components/ui/tabs";
import { ECourseTab } from "../../constants";

export default function ProblemsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<string[]>([]);
  const [topicFilter, setTopicFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: EDirection;
  }>({ key: "id", direction: EDirection.ASC });

  const allTopics = useMemo(
    () => [...new Set(mockProblems.map((p) => p.topic))],
    []
  );
  const allDifficulties = [
    EDifficulty.EASY,
    EDifficulty.MEDIUM,
    EDifficulty.HARD,
  ];
  const allStatuses = [
    EProblemStatus.COMPLETED,
    EProblemStatus.IN_PROGRESS,
    EProblemStatus.NOT_STARTED,
  ];

  const filteredProblems = useMemo(() => {
    return mockProblems
      .filter((problem) => {
        const matchesSearch =
          problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          problem.topic.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDifficulty =
          difficultyFilter.length === 0 ||
          difficultyFilter.includes(problem.difficulty);
        const matchesTopic =
          topicFilter.length === 0 || topicFilter.includes(problem.topic);
        const matchesStatus =
          statusFilter.length === 0 || statusFilter.includes(problem.status);
        return (
          matchesSearch && matchesDifficulty && matchesTopic && matchesStatus
        );
      })
      .sort((a, b) => {
        const aVal = a[sortConfig.key as keyof typeof a];
        const bVal = b[sortConfig.key as keyof typeof b];
        if (aVal < bVal)
          return sortConfig.direction === EDirection.ASC ? -1 : 1;
        if (aVal > bVal)
          return sortConfig.direction === EDirection.ASC ? 1 : -1;
        return 0;
      });
  }, [searchQuery, difficultyFilter, topicFilter, statusFilter, sortConfig]);

  const handleSort = (key: string) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === EDirection.ASC
          ? EDirection.DESC
          : EDirection.ASC,
    }));
  };

  const activeFiltersCount =
    difficultyFilter.length + topicFilter.length + statusFilter.length;

  return (
    <TabsContent value={ECourseTab.PROBLEMS.toLowerCase()} id="problems-panel">
      <div className="space-y-4">
        <NeonCard variant="elevated" padding="compact">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <NeonInput
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              }
              className="flex-1 max-w-md"
            />
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                {allDifficulties.map((diff) => (
                  <FilterPill
                    key={diff}
                    active={difficultyFilter.includes(diff)}
                    onClick={() =>
                      setDifficultyFilter((prev) =>
                        prev.includes(diff)
                          ? prev.filter((d) => d !== diff)
                          : [...prev, diff]
                      )
                    }
                    className={cn(
                      "capitalize",
                      diff === EDifficulty.EASY &&
                        "bg-[var(--semantic-soft)]/10 text-[var(--semantic-soft)]",
                      diff === EDifficulty.MEDIUM &&
                        "bg-[var(--warning-soft)]/10 text-[var(--warning-soft)]",
                      diff === EDifficulty.HARD &&
                        "bg-[var(--semantic-hard)]/10 text-[var(--semantic-hard)]"
                    )}
                  >
                    {diff}
                  </FilterPill>
                ))}
              </div>
              <NeonSelect
                placeholder="All Topics"
                options={allTopics.map((t) => ({ value: t, label: t }))}
                value={topicFilter.join(",")}
                onChange={(e) => {
                  const values = e.target.value
                    ? e.target.value.split(",")
                    : [];
                  setTopicFilter(values);
                }}
                className="w-[160px]"
              />
              <NeonSelect
                placeholder="All Status"
                options={allStatuses.map((s) => ({
                  value: s,
                  label: s.replace("-", " "),
                }))}
                value={statusFilter.join(",")}
                onChange={(e) => {
                  const values = e.target.value
                    ? e.target.value.split(",")
                    : [];
                  setStatusFilter(values);
                }}
                className="w-[140px]"
              />
              {activeFiltersCount > 0 && (
                <NeonButton
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setDifficultyFilter([]);
                    setTopicFilter([]);
                    setStatusFilter([]);
                  }}
                >
                  Clear filters ({activeFiltersCount})
                </NeonButton>
              )}
            </div>
          </div>
        </NeonCard>

        <NeonCard variant="elevated" padding="none">
          <NeonTable>
            <NeonTableHeader>
              <NeonTableRow>
                <NeonTableHead
                  onClick={() => handleSort("title")}
                  className="cursor-pointer"
                >
                  Problem{" "}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="inline ml-1"
                  >
                    <path d="M7 16l5-5 5 5M7 8l5 5 5-5" />
                  </svg>
                </NeonTableHead>
                <NeonTableHead
                  onClick={() => handleSort("difficulty")}
                  className="cursor-pointer hidden md:table-cell"
                >
                  Difficulty
                </NeonTableHead>
                <NeonTableHead
                  onClick={() => handleSort("topic")}
                  className="cursor-pointer hidden lg:table-cell"
                >
                  Topic
                </NeonTableHead>
                <NeonTableHead
                  onClick={() => handleSort("submissions")}
                  className="cursor-pointer hidden lg:table-cell"
                >
                  Submissions
                </NeonTableHead>
                <NeonTableHead
                  onClick={() => handleSort("solved")}
                  className="cursor-pointer hidden xl:table-cell"
                >
                  Solved
                </NeonTableHead>
                <NeonTableHead
                  onClick={() => handleSort("avgTime")}
                  className="cursor-pointer hidden xl:table-cell"
                >
                  Avg Time
                </NeonTableHead>
                <NeonTableHead>Status</NeonTableHead>
                <NeonTableHead className="w-[60px]">Actions</NeonTableHead>
              </NeonTableRow>
            </NeonTableHeader>
            <NeonTableBody>
              {filteredProblems.map((problem) => (
                <NeonTableRow key={problem.id} clickable>
                  <NeonTableCell className="font-medium">
                    {problem.title}
                  </NeonTableCell>
                  <NeonTableCell className="hidden md:table-cell">
                    <NeonBadge
                      variant={problem.difficulty as "easy" | "medium" | "hard"}
                    >
                      {problem.difficulty}
                    </NeonBadge>
                  </NeonTableCell>
                  <NeonTableCell className="hidden lg:table-cell">
                    {problem.topic}
                  </NeonTableCell>
                  <NeonTableCell className="hidden lg:table-cell font-mono">
                    {problem.submissions}
                  </NeonTableCell>
                  <NeonTableCell className="hidden xl:table-cell font-mono text-[var(--semantic-soft)]">
                    {problem.solved}
                  </NeonTableCell>
                  <NeonTableCell className="hidden xl:table-cell font-mono">
                    {problem.avgTime}
                  </NeonTableCell>
                  <NeonTableCell>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-medium uppercase tracking-[0.05em]",
                        problem.status === "completed" &&
                          "bg-[var(--semantic-soft)]/10 text-[var(--semantic-soft)]",
                        problem.status === "in-progress" &&
                          "bg-[var(--warning-soft)]/10 text-[var(--warning-soft)]",
                        problem.status === "not-started" &&
                          "bg-recessed text-text-muted"
                      )}
                    >
                      {problem.status === "completed" && (
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                      {problem.status === "in-progress" && (
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </svg>
                      )}
                      {problem.status.replace("-", " ")}
                    </span>
                  </NeonTableCell>
                  <NeonTableCell>
                    <NeonButton
                      variant="ghost"
                      size="icon"
                      aria-label={`Edit ${problem.title}`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </NeonButton>
                  </NeonTableCell>
                </NeonTableRow>
              ))}
            </NeonTableBody>
          </NeonTable>
          {filteredProblems.length === 0 && (
            <div className="p-12 text-center text-text-muted">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="mx-auto mb-4 opacity-30"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <p className="body-text">No problems match your filters</p>
            </div>
          )}
        </NeonCard>
      </div>
    </TabsContent>
  );
}
