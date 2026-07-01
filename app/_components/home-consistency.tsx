import dayjs from "dayjs";
import { Flame } from "lucide-react";

import type { GetHomeData200ConsistencyByDay } from "@/app/_lib/api/fetch-generated";
import { getConsistencyCellClassName } from "@/lib/consistency";
import { cn } from "@/lib/utils";

const WEEK_DAY_LETTERS = ["S", "T", "Q", "Q", "S", "S", "D"];

type HomeConsistencyProps = {
  consistencyByDay: GetHomeData200ConsistencyByDay;
  workoutStreak: number;
};

export const HomeConsistency = ({
  consistencyByDay,
  workoutStreak,
}: HomeConsistencyProps) => {
  const today = dayjs();
  const dayOfWeek = today.day();
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = today.add(diffToMonday, "day");

  return (
    <div className="flex w-full gap-3">
      <div className="flex flex-1 items-center justify-between rounded-xl border border-border p-5">
        {WEEK_DAY_LETTERS.map((letter, index) => {
          const date = monday.add(index, "day");
          const dateKey = date.format("YYYY-MM-DD");
          const dayConsistency = consistencyByDay[dateKey];
          const isToday = date.isSame(today, "day");

          return (
            <div key={dateKey} className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "size-5 rounded-md",
                  getConsistencyCellClassName(dayConsistency),
                  isToday && "border-2 border-primary",
                )}
              />
              <span className="text-xs text-muted-foreground">{letter}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-streak/8 px-5 py-2">
        <Flame className="size-4 text-streak" />
        <span className="text-base font-semibold text-foreground">
          {workoutStreak}
        </span>
      </div>
    </div>
  );
};
