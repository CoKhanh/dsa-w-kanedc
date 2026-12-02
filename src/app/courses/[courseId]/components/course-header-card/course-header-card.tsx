"use client";
import { NeonCard, NeonButton } from "@/components/shared";
import { mockCourse } from "@/constants/mock-data";
import { PlusIcon } from "lucide-react";

export default function CourseHeaderCard() {
  return (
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
            <span className="text-text-primary">{mockCourse.instructor}</span>
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <NeonButton variant="primary" size="default">
            <PlusIcon className="font-bold" />
            Add Problem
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
  );
}
