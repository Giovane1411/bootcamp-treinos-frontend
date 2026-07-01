import dayjs from "dayjs";
import { redirect } from "next/navigation";
import Link from "next/link";

import { getHomeData, getUserTrainData } from "@/app/_lib/api/fetch-generated";
import { requireOnboarding } from "@/app/_lib/require-onboarding";
import { HomeBanner } from "@/app/_components/home-banner";
import { HomeConsistency } from "@/app/_components/home-consistency";
import { BottomNavBar } from "@/components/bottom-nav-bar";
import { Button } from "@/components/ui/button";
import { WorkoutDayCard } from "@/components/workout-day-card";

export default async function Home() {
  await requireOnboarding();

  const today = dayjs().format("YYYY-MM-DD");

  const [homeDataResponse, userTrainDataResponse] = await Promise.all([
    getHomeData(today),
    getUserTrainData(),
  ]);

  if (homeDataResponse.status === 401) {
    redirect("/auth");
  }

  if (homeDataResponse.status !== 200) {
    throw new Error(homeDataResponse.data.error);
  }

  const {
    activeWorkoutPlanId,
    todayWorkoutDay,
    consistencyByDay,
    workoutStreak,
  } = homeDataResponse.data;

  const userName =
    userTrainDataResponse.status === 200
      ? userTrainDataResponse.data?.userName
      : undefined;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <HomeBanner userName={userName} />

      <div className="flex flex-1 flex-col">
        <section className="flex flex-col gap-3 px-5 pt-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Consistência
            </h2>
            <Button
              variant="link"
              className="h-auto p-0 text-xs font-normal text-primary"
            >
              Ver histórico
            </Button>
          </div>
          <HomeConsistency
            consistencyByDay={consistencyByDay}
            workoutStreak={workoutStreak}
          />
        </section>

        <section className="flex flex-col gap-3 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Treino de Hoje
            </h2>
            <Button
              asChild={!!activeWorkoutPlanId}
              variant="link"
              className="h-auto p-0 text-xs font-normal text-primary"
            >
              {activeWorkoutPlanId ? (
                <Link href={`/workout-plans/${activeWorkoutPlanId}`}>
                  Ver treinos
                </Link>
              ) : (
                "Ver treinos"
              )}
            </Button>
          </div>

          {todayWorkoutDay ? (
            <WorkoutDayCard
              href={`/workout-plans/${todayWorkoutDay.workoutPlanId}/days/${todayWorkoutDay.id}`}
              name={todayWorkoutDay.name}
              weekDay={todayWorkoutDay.weekDay}
              coverImageUrl={todayWorkoutDay.coverImageUrl}
              estimatedDurationInSeconds={
                todayWorkoutDay.estimatedDurationInSeconds
              }
              exercisesCount={todayWorkoutDay.exercisesCount}
            />
          ) : (
            <p className="text-sm text-muted-foreground">
              Nenhum treino programado para hoje.
            </p>
          )}
        </section>
      </div>

      <BottomNavBar />
    </div>
  );
}
