import dayjs, { type Dayjs } from "dayjs";

import type { GetStats200ConsistencyByDay } from "@/app/_lib/api/fetch-generated";
import { getConsistencyCellClassName } from "@/lib/consistency";
import { cn } from "@/lib/utils";

const MONTH_LABELS = [
  "Jan",
  "Fev",
  "Mar",
  "Abr",
  "Mai",
  "Jun",
  "Jul",
  "Ago",
  "Set",
  "Out",
  "Nov",
  "Dez",
];

const firstMondayOnOrAfter = (date: Dayjs) => {
  const daysUntilMonday = (1 - date.day() + 7) % 7;
  return date.add(daysUntilMonday, "day");
};

const getWeeksInMonth = (monthDate: Dayjs) => {
  const monthStart = monthDate.startOf("month");
  const weeks: Dayjs[] = [];

  let weekStart = firstMondayOnOrAfter(monthStart);
  while (weekStart.month() === monthStart.month()) {
    weeks.push(weekStart);
    weekStart = weekStart.add(7, "day");
  }

  return weeks;
};

type ConsistencyHeatmapProps = {
  consistencyByDay: GetStats200ConsistencyByDay;
};

export const ConsistencyHeatmap = ({
  consistencyByDay,
}: ConsistencyHeatmapProps) => {
  const today = dayjs();
  const months = [
    today.subtract(2, "month"),
    today.subtract(1, "month"),
    today,
  ];

  return (
    <div className="flex w-full items-start gap-1 overflow-hidden rounded-xl border border-border p-5">
      {months.map((monthDate, monthIndex) => {
        const isLastMonth = monthIndex === months.length - 1;
        const weeks = getWeeksInMonth(monthDate);

        return (
          <div
            key={monthDate.format("YYYY-MM")}
            className={cn(
              "flex flex-col items-start justify-center gap-1.5",
              isLastMonth ? "flex-1" : "shrink-0",
            )}
          >
            <p className="text-xs text-muted-foreground">
              {MONTH_LABELS[monthDate.month()]}
            </p>
            <div className="flex items-start gap-1">
              {weeks.map((weekStart) => (
                <div
                  key={weekStart.format("YYYY-MM-DD")}
                  className="flex flex-col items-start gap-1"
                >
                  {Array.from({ length: 7 }, (_, dayIndex) => {
                    const date = weekStart.add(dayIndex, "day");
                    const dateKey = date.format("YYYY-MM-DD");
                    const dayConsistency = consistencyByDay[dateKey];

                    return (
                      <div
                        key={dateKey}
                        className={cn(
                          "size-5 rounded-md",
                          getConsistencyCellClassName(dayConsistency),
                        )}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
