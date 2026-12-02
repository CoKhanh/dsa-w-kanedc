"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import {
  AppShell,
  NeonCard,
  NeonCardHeader,
  NeonCardTitle,
  NeonCardDescription,
  NeonCardContent,
  NeonButton,
  NeonBadge,
  FilterPill,
  NeonTable,
  NeonTableHeader,
  NeonTableBody,
  NeonTableRow,
  NeonTableHead,
  NeonTableCell,
  NeonTabs,
  NeonInput,
  NeonSelect,
  NeonSlider,
  NeonCheckbox,
  GradientAvatar,
} from "@/components/shared";
import { cn } from "@/lib/utils";
import { mockCourse, mockProblems, mockStudents } from "@/constants/mock-data";
import { EDifficulty } from "@/types/difficulty";
import { ETopic } from "@/types/topic";
import { EDirection } from "@/types/direction";
import { EProblemStatus, EStudentStatus } from "@/types/status";

const analyticsData = {
  completionOverTime: [
    { week: "Week 1", completed: 12 },
    { week: "Week 2", completed: 28 },
    { week: "Week 3", completed: 45 },
    { week: "Week 4", completed: 67 },
    { week: "Week 5", completed: 89 },
    { week: "Week 6", completed: 112 },
    { week: "Week 7", completed: 128 },
    { week: "Week 8", completed: 142 },
  ],
  difficultyDistribution: [
    { difficulty: EDifficulty.EASY, count: 18, color: "var(--semantic-soft)" },
    { difficulty: EDifficulty.MEDIUM, count: 20, color: "var(--warning-soft)" },
    { difficulty: EDifficulty.HARD, count: 9, color: "var(--semantic-hard)" },
  ],
  topicPerformance: [
    { topic: ETopic.ARRAYS, avgScore: 92, attempts: 142 },
    { topic: ETopic.STACKS, avgScore: 88, attempts: 135 },
    { topic: ETopic.LINKED_LISTS, avgScore: 82, attempts: 128 },
    { topic: ETopic.TREES, avgScore: 68, attempts: 98 },
    { topic: ETopic.SLIDING_WINDOW, avgScore: 72, attempts: 87 },
    { topic: ETopic.GRAPHS, avgScore: 54, attempts: 76 },
    { topic: ETopic.DESIGN, avgScore: 40, attempts: 45 },
    { topic: ETopic.TWO_POINTER, avgScore: 32, attempts: 38 },
    { topic: ETopic.BINARY_SEARCH, avgScore: 25, attempts: 32 },
    { topic: ETopic.DYNAMIC_PROGRAMMING, avgScore: 18, attempts: 28 },
  ],
};

export default function CourseDetailPage() {
  const params = useParams();
  const courseId = params.courseId as string;

  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<string[]>([]);
  const [topicFilter, setTopicFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [scoreRange, setScoreRange] = useState<number[]>([0, 100]);
  const [showOnlyActive, setShowOnlyActive] = useState(false);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: EDirection;
  }>({ key: "id", direction: EDirection.ASC });
  const [activeTab, setActiveTab] = useState("problems");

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

  const filteredStudents = useMemo(() => {
    return mockStudents
      .filter((student) => {
        const matchesSearch =
          student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          student.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesScore =
          student.avgScore >= scoreRange[0] &&
          student.avgScore <= scoreRange[1];
        const matchesActive =
          !showOnlyActive || student.status === EStudentStatus.ACTIVE;
        return matchesSearch && matchesScore && matchesActive;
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
  }, [searchQuery, scoreRange, showOnlyActive, sortConfig]);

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

  const tabs = [
    { id: "problems", label: "Problems", count: mockProblems.length },
    { id: "students", label: "Students", count: mockStudents.length },
    { id: "analytics", label: "Analytics" },
  ];

  return (
    <AppShell
      headerProps={{
        title: mockCourse.name,
        status: { label: mockCourse.term, variant: "active" },
        repoContext: mockCourse.code,
        user: { email: "instructor@university.edu", name: "Dr. Sarah Chen" },
      }}
    >
      <div className="space-y-6">
        {/* Course Header Card */}
        <NeonCard variant="elevated" padding="default">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-body text-text-muted font-mono">
                  {mockCourse.code}
                </span>
                <span className="px-2 py-1 text-[11px] font-medium uppercase tracking-[0.05em] rounded-[4px] bg-recessed text-text-secondary">
                  {mockCourse.term}
                </span>
              </div>
              <h2 className="page-title mb-2">{mockCourse.name}</h2>
              <p className="body-text text-text-secondary max-w-2xl">
                {mockCourse.description}
              </p>
              <p className="helper-text mt-3">
                Instructor:{" "}
                <span className="text-text-primary">
                  {mockCourse.instructor}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              <NeonButton variant="primary" size="default">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="mr-1.5"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                Add Problem
              </NeonButton>
              <NeonButton variant="outline-accent" size="default">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="mr-1.5"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Import
              </NeonButton>
              <NeonButton variant="ghost" size="icon" aria-label="More options">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="19" cy="12" r="1" />
                  <circle cx="5" cy="12" r="1" />
                </svg>
              </NeonButton>
            </div>
          </div>
        </NeonCard>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <NeonCard variant="elevated" padding="compact">
            <div className="flex items-center justify-between">
              <div>
                <p className="helper-text">Total Problems</p>
                <p className="stat-value text-3xl font-bold text-text-primary">
                  {mockCourse.stats.problems}
                </p>
              </div>
              <div className="w-12 h-12 rounded-[10px] flex items-center justify-center bg-[var(--neon-green)]/10 text-[var(--neon-green)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
                </svg>
              </div>
            </div>
          </NeonCard>

          <NeonCard variant="elevated" padding="compact">
            <div className="flex items-center justify-between">
              <div>
                <p className="helper-text">Enrolled Students</p>
                <p className="stat-value text-3xl font-bold text-text-primary">
                  {mockCourse.stats.students}
                </p>
              </div>
              <div className="w-12 h-12 rounded-[10px] flex items-center justify-center bg-[var(--accent-cyan)]/10 text-[var(--accent-cyan)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
            </div>
          </NeonCard>

          <NeonCard variant="elevated" padding="compact">
            <div className="flex items-center justify-between">
              <div>
                <p className="helper-text">Completion Rate</p>
                <p className="stat-value text-3xl font-bold text-text-primary">
                  {mockCourse.stats.completionRate}%
                </p>
              </div>
              <div className="w-12 h-12 rounded-[10px] flex items-center justify-center bg-[var(--neon-magenta)]/10 text-[var(--neon-magenta)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
            </div>
          </NeonCard>

          <NeonCard variant="elevated" padding="compact">
            <div className="flex items-center justify-between">
              <div>
                <p className="helper-text">Average Score</p>
                <p className="stat-value text-3xl font-bold text-text-primary">
                  {mockCourse.stats.avgScore}%
                </p>
              </div>
              <div className="w-12 h-12 rounded-[10px] flex items-center justify-center bg-[var(--warning-soft)] text-[var(--warning-hard)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              </div>
            </div>
          </NeonCard>

          <NeonCard variant="elevated" padding="compact">
            <div className="flex items-center justify-between">
              <div>
                <p className="helper-text">Active Now</p>
                <p className="stat-value text-3xl font-bold text-[var(--semantic-soft)]">
                  {mockCourse.stats.activeNow}
                </p>
              </div>
              <div className="w-12 h-12 rounded-[10px] flex items-center justify-center bg-[var(--semantic-soft)]/10 text-[var(--semantic-soft)]">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </div>
            </div>
          </NeonCard>
        </div>

        {/* Tabs */}
        <NeonTabs tabs={tabs} defaultTab="problems" onChange={setActiveTab}>
          {/* Problems Tab */}
          <div
            role="tabpanel"
            id="problems-panel"
            aria-labelledby="problems-trigger"
            className="space-y-4"
          >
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
                          variant={
                            problem.difficulty as "easy" | "medium" | "hard"
                          }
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

          {/* Students Tab */}
          <div
            role="tabpanel"
            id="students-panel"
            aria-labelledby="students-trigger"
            className="space-y-4 hidden"
            style={{ display: activeTab === "students" ? "block" : "none" }}
          >
            <NeonCard variant="elevated" padding="compact">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <NeonInput
                  placeholder="Search students..."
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
                  <NeonSlider
                    label="Score Range"
                    value={scoreRange}
                    onValueChange={(v) =>
                      setScoreRange(Array.isArray(v) ? v : [v])
                    }
                    min={0}
                    max={100}
                    step={5}
                    showValue
                    className="w-[280px]"
                  />
                  <NeonCheckbox
                    label="Active only"
                    checked={showOnlyActive}
                    onChange={(e) => setShowOnlyActive(e.target.checked)}
                  />
                </div>
              </div>
            </NeonCard>

            <NeonCard variant="elevated" padding="none">
              <NeonTable>
                <NeonTableHeader>
                  <NeonTableRow>
                    <NeonTableHead
                      onClick={() => handleSort("name")}
                      className="cursor-pointer"
                    >
                      Student
                    </NeonTableHead>
                    <NeonTableHead
                      onClick={() => handleSort("problemsSolved")}
                      className="cursor-pointer hidden md:table-cell"
                    >
                      Solved
                    </NeonTableHead>
                    <NeonTableHead
                      onClick={() => handleSort("totalTime")}
                      className="cursor-pointer hidden lg:table-cell"
                    >
                      Total Time
                    </NeonTableHead>
                    <NeonTableHead
                      onClick={() => handleSort("avgScore")}
                      className="cursor-pointer"
                    >
                      Avg Score
                    </NeonTableHead>
                    <NeonTableHead
                      onClick={() => handleSort("lastActive")}
                      className="cursor-pointer hidden lg:table-cell"
                    >
                      Last Active
                    </NeonTableHead>
                    <NeonTableHead>Status</NeonTableHead>
                    <NeonTableHead className="w-[60px]">Actions</NeonTableHead>
                  </NeonTableRow>
                </NeonTableHeader>
                <NeonTableBody>
                  {filteredStudents.map((student) => (
                    <NeonTableRow key={student.id} clickable>
                      <NeonTableCell>
                        <div className="flex items-center gap-3">
                          <GradientAvatar fallback={student.avatar} size="sm" />
                          <div>
                            <p className="font-medium">{student.name}</p>
                            <p className="helper-text text-xs truncate max-w-[200px]">
                              {student.email}
                            </p>
                          </div>
                        </div>
                      </NeonTableCell>
                      <NeonTableCell className="hidden md:table-cell font-mono text-[var(--neon-green)]">
                        {student.problemsSolved}
                      </NeonTableCell>
                      <NeonTableCell className="hidden lg:table-cell font-mono">
                        {student.totalTime}
                      </NeonTableCell>
                      <NeonTableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold">
                            {student.avgScore}%
                          </span>
                          <div className="w-20 h-1.5 bg-recessed rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[var(--neon-green)] rounded-full"
                              style={{ width: `${student.avgScore}%` }}
                            />
                          </div>
                        </div>
                      </NeonTableCell>
                      <NeonTableCell className="hidden lg:table-cell text-text-secondary font-mono">
                        {student.lastActive}
                      </NeonTableCell>
                      <NeonTableCell>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] text-[11px] font-medium uppercase tracking-[0.05em]",
                            student.status === EStudentStatus.ACTIVE &&
                              "bg-[var(--semantic-soft)]/10 text-[var(--semantic-soft)]",
                            student.status === EStudentStatus.IDLE &&
                              "bg-[var(--warning-soft)]/10 text-[var(--warning-soft)]",
                            student.status === EStudentStatus.OFFLINE &&
                              "bg-recessed text-text-muted"
                          )}
                        >
                          <span
                            className={cn(
                              "w-1.5 h-1.5 rounded-full",
                              student.status === EStudentStatus.ACTIVE &&
                                "bg-[var(--semantic-soft)]",
                              student.status === EStudentStatus.IDLE &&
                                "bg-[var(--warning-soft)]",
                              student.status === EStudentStatus.OFFLINE &&
                                "bg-border-default"
                            )}
                          />
                          {student.status}
                        </span>
                      </NeonTableCell>
                      <NeonTableCell>
                        <NeonButton
                          variant="ghost"
                          size="icon"
                          aria-label={`View ${student.name}`}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          >
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </NeonButton>
                      </NeonTableCell>
                    </NeonTableRow>
                  ))}
                </NeonTableBody>
              </NeonTable>
              {filteredStudents.length === 0 && (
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
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <p className="body-text">No students match your filters</p>
                </div>
              )}
            </NeonCard>
          </div>

          {/* Analytics Tab */}
          <div
            role="tabpanel"
            id="analytics-panel"
            aria-labelledby="analytics-trigger"
            className="space-y-6 hidden"
            style={{ display: activeTab === "analytics" ? "block" : "none" }}
          >
            <div className="grid lg:grid-cols-2 gap-6">
              <NeonCard variant="elevated" padding="default">
                <NeonCardHeader>
                  <NeonCardTitle>Completion Over Time</NeonCardTitle>
                  <NeonCardDescription>
                    Weekly problem completion progress
                  </NeonCardDescription>
                </NeonCardHeader>
                <NeonCardContent>
                  <div className="h-64 flex items-end gap-2">
                    {analyticsData.completionOverTime.map((week, i) => (
                      <div
                        key={week.week}
                        className="flex-1 flex flex-col items-center gap-2"
                      >
                        <div
                          className="w-full bg-[var(--neon-green)] rounded-t-[4px] transition-all hover:opacity-80"
                          style={{ height: `${(week.completed / 142) * 100}%` }}
                        />
                        <span className="helper-text text-xs text-center">
                          {week.week}
                        </span>
                        <span className="body-text font-bold text-[var(--neon-green)]">
                          {week.completed}
                        </span>
                      </div>
                    ))}
                  </div>
                </NeonCardContent>
              </NeonCard>

              <NeonCard variant="elevated" padding="default">
                <NeonCardHeader>
                  <NeonCardTitle>Difficulty Distribution</NeonCardTitle>
                  <NeonCardDescription>
                    Problems by difficulty level
                  </NeonCardDescription>
                </NeonCardHeader>
                <NeonCardContent>
                  <div className="space-y-4">
                    {analyticsData.difficultyDistribution.map((item) => (
                      <div
                        key={item.difficulty}
                        className="flex items-center gap-4"
                      >
                        <div className="w-24 text-sm font-medium text-text-secondary">
                          {item.difficulty}
                        </div>
                        <div className="flex-1 h-6 bg-recessed rounded-[3px] overflow-hidden">
                          <div
                            className="h-full rounded-[3px] transition-all"
                            style={{
                              width: `${(item.count / 47) * 100}%`,
                              background: item.color,
                            }}
                          />
                        </div>
                        <span className="font-mono font-bold w-12 text-right">
                          {item.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </NeonCardContent>
              </NeonCard>
            </div>

            <NeonCard variant="elevated" padding="default">
              <NeonCardHeader>
                <NeonCardTitle>Topic Performance</NeonCardTitle>
                <NeonCardDescription>
                  Average scores and attempt counts by topic
                </NeonCardDescription>
              </NeonCardHeader>
              <NeonCardContent>
                <NeonTable>
                  <NeonTableHeader>
                    <NeonTableRow>
                      <NeonTableHead>Topic</NeonTableHead>
                      <NeonTableHead className="text-right">
                        Avg Score
                      </NeonTableHead>
                      <NeonTableHead className="text-right hidden md:table-cell">
                        Attempts
                      </NeonTableHead>
                      <NeonTableHead>Performance</NeonTableHead>
                    </NeonTableRow>
                  </NeonTableHeader>
                  <NeonTableBody>
                    {analyticsData.topicPerformance.map((topic) => (
                      <NeonTableRow key={topic.topic}>
                        <NeonTableCell className="font-medium">
                          {topic.topic}
                        </NeonTableCell>
                        <NeonTableCell className="text-right font-mono font-bold">
                          {topic.avgScore}%
                        </NeonTableCell>
                        <NeonTableCell className="text-right hidden md:table-cell font-mono text-text-secondary">
                          {topic.attempts}
                        </NeonTableCell>
                        <NeonTableCell>
                          <div className="w-full h-2 bg-recessed rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${topic.avgScore}%`,
                                background:
                                  topic.avgScore >= 70
                                    ? "var(--semantic-soft)"
                                    : topic.avgScore >= 50
                                      ? "var(--warning-soft)"
                                      : "var(--semantic-hard)",
                              }}
                            />
                          </div>
                        </NeonTableCell>
                      </NeonTableRow>
                    ))}
                  </NeonTableBody>
                </NeonTable>
              </NeonCardContent>
            </NeonCard>
          </div>
        </NeonTabs>
      </div>
    </AppShell>
  );
}
