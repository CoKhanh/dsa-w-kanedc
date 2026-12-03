"use client";

import { useState, useMemo } from "react";
import {
  NeonCard,
  NeonButton,
  NeonTable,
  NeonTableHeader,
  NeonTableBody,
  NeonTableRow,
  NeonTableHead,
  NeonTableCell,
  NeonInput,
  NeonSlider,
  NeonCheckbox,
} from "@/components/shared";
import { cn } from "@/lib/utils";
import { mockStudents } from "@/constants/mock-data";
import { EDirection } from "@/types/direction";
import { EStudentStatus } from "@/types/status";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TabsContent } from "@/components/ui/tabs";
import { ECourseTab } from "../../constants";

const MAX_SCORE_RANGE = 100;

export default function StudentsTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [scoreRange, setScoreRange] = useState<number[]>([0, MAX_SCORE_RANGE]);
  const [showOnlyActive, setShowOnlyActive] = useState(false);
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: EDirection;
  }>({ key: "id", direction: EDirection.ASC });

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

  return (
    <TabsContent value={ECourseTab.STUDENTS.toLowerCase()} id="students-panel">
      <div className="space-y-4">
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
                onValueChange={(v) => setScoreRange(Array.isArray(v) ? v : [v])}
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
                      <Avatar className={"bg-accent-green"}>
                        <AvatarImage src={student.avatar} />
                        <AvatarFallback>{student.avatar}</AvatarFallback>
                      </Avatar>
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
    </TabsContent>
  );
}
