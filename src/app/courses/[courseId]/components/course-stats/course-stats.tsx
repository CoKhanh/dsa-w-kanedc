"use client";

import { NeonCard } from "@/components/shared";
import { mockCourse } from "@/constants/mock-data";

export default function CourseStats() {
  return (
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
  );
}
