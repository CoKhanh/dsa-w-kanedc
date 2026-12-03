"use client";

import {
  NeonCard,
  NeonCardHeader,
  NeonCardTitle,
  NeonCardDescription,
  NeonCardContent,
  NeonTable,
  NeonTableHeader,
  NeonTableBody,
  NeonTableRow,
  NeonTableHead,
  NeonTableCell,
} from "@/components/shared";
import { EDifficulty } from "@/types/difficulty";
import { ETopic } from "@/types/topic";
import { TabsContent } from "@/components/ui/tabs";
import { ECourseTab } from "../../constants";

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

export default function AnalyticsTab() {
  return (
    <TabsContent
      value={ECourseTab.ANALYTICS.toLowerCase()}
      id="analytics-panel"
    >
      <div className="space-y-6">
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
    </TabsContent>
  );
}
