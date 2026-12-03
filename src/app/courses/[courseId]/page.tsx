"use client";

import CourseStats from "./components/course-stats/course-stats";
import CourseHeaderCard from "./components/course-header-card/course-header-card";
import CourseTabs from "./components/course-tabs/course-tabs";

export default function CourseDetailPage() {
  return (
    <div className="space-y-6">
      {/* Course Header Card */}
      <CourseHeaderCard />

      {/* Stats Row */}
      <CourseStats />

      {/* Tabs */}
      <CourseTabs />
    </div>
  );
}
