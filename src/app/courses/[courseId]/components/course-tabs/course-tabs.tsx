"use client";

import { useState } from "react";
import { NeonTabs } from "@/components/shared";
import { mockProblems, mockStudents } from "@/constants/mock-data";
import ProblemsTab from "./components/problems-tab/problems-tab";
import StudentsTab from "./components/students-tab/students-tab";
import AnalyticsTab from "./components/analytics-tab/analytics-tab";
import { ECourseTab } from "./constants";

export default function CourseTabs() {
  const [activeTab, setActiveTab] = useState("problems");

  const tabs = [
    {
      id: ECourseTab.PROBLEMS.toLowerCase(),
      label: ECourseTab.PROBLEMS,
      count: mockProblems.length,
    },
    {
      id: ECourseTab.STUDENTS.toLowerCase(),
      label: ECourseTab.STUDENTS,
      count: mockStudents.length,
    },
    { id: ECourseTab.ANALYTICS.toLowerCase(), label: ECourseTab.ANALYTICS },
  ];

  return (
    <NeonTabs tabs={tabs} value={activeTab} onValueChange={setActiveTab}>
      {/* Problems Tab */}
      <ProblemsTab />

      {/* Students Tab */}
      <StudentsTab />

      {/* Analytics Tab */}
      <AnalyticsTab />
    </NeonTabs>
  );
}
