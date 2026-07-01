import dayjs from "dayjs";
import { CircleCheck, CirclePercent, Hourglass } from "lucide-react";
import { redirect } from "next/navigation";

import { getStats } from "@/app/_lib/api/fetch-generated";
import { requireOnboarding } from "@/app/_lib/require-onboarding";
import { BottomNavBar } from "@/components/bottom-nav-bar";

import { ConsistencyHeatmap } from "./_components/consistency-heatmap";
import { StatCard } from "./_components/stat-card";
import { StreakBanner } from "./_components/streak-banner";

export default async function StatsPage() {
  await requireOnboarding();

  const from = dayjs()
    .subtract(2, "month")
    .startOf("month")
    .format("YYYY-MM-DD");
  const to = dayjs().format("YYYY-MM-DD");

  const statsResponse = await getStats({ from, to });

  if (statsResponse.status === 401) {
    redirect("/auth");
  }

  if (statsResponse.status !== 200) {
    throw new Error(statsResponse.data.error);
  }

  const {
    workoutStreak,
    consistencyByDay,
    completedWorkoutsCount,
    conclusionRate,
    totalTimeInSeconds,
  } = statsResponse.data;

  const totalHours = Math.floor(totalTimeInSeconds / 3600);
  const totalMinutes = Math.floor((totalTimeInSeconds % 3600) / 60);

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex h-14 w-full items-center p-5">
        <p className="font-anton text-[22px] text-foreground uppercase">
          Fit.ai
        </p>
      </header>

      <div className="flex flex-1 flex-col">
        <div className="px-5">
          <StreakBanner workoutStreak={workoutStreak} />
        </div>

        <section className="flex flex-col gap-3 p-5">
          <p className="text-lg font-semibold text-foreground">Consistência</p>
          <ConsistencyHeatmap consistencyByDay={consistencyByDay} />
        </section>

        <section className="flex flex-col gap-3 px-5 pb-5">
          <div className="flex gap-3">
            <StatCard
              icon={CircleCheck}
              value={String(completedWorkoutsCount)}
              label="Treinos Feitos"
              className="flex-1"
            />
            <StatCard
              icon={CirclePercent}
              value={`${Math.round(conclusionRate * 100)}%`}
              label="Taxa de conclusão"
              className="flex-1"
            />
          </div>
          <StatCard
            icon={Hourglass}
            value={`${totalHours}h${String(totalMinutes).padStart(2, "0")}m`}
            label="Tempo Total"
          />
        </section>
      </div>

      <BottomNavBar active="stats" />
    </div>
  );
}
