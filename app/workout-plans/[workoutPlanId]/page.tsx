import { notFound, redirect } from "next/navigation";

import { getWorkoutPlan } from "@/app/_lib/api/fetch-generated";
import { requireOnboarding } from "@/app/_lib/require-onboarding";
import { BottomNavBar } from "@/components/bottom-nav-bar";
import { WorkoutDayCard } from "@/components/workout-day-card";

import { PlanBanner } from "./_components/plan-banner";
import { RestDayCard } from "./_components/rest-day-card";

type WorkoutPlanPageProps = {
  params: Promise<{ workoutPlanId: string }>;
};

export default async function WorkoutPlanPage({
  params,
}: WorkoutPlanPageProps) {
  await requireOnboarding();

  const { workoutPlanId } = await params;

  const workoutPlanResponse = await getWorkoutPlan(workoutPlanId);

  if (workoutPlanResponse.status === 401) {
    redirect("/auth");
  }

  if (workoutPlanResponse.status === 404) {
    notFound();
  }

  if (workoutPlanResponse.status !== 200) {
    throw new Error(workoutPlanResponse.data.error);
  }

  const workoutPlan = workoutPlanResponse.data;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <PlanBanner name={workoutPlan.name} />

      <div className="flex flex-1 flex-col">
        <section className="flex flex-col items-center gap-3 p-5">
          {workoutPlan.workoutDays.map((workoutDay) =>
            workoutDay.isRest ? (
              <RestDayCard key={workoutDay.id} weekDay={workoutDay.weekDay} />
            ) : (
              <WorkoutDayCard
                key={workoutDay.id}
                href={`/workout-plans/${workoutPlanId}/days/${workoutDay.id}`}
                name={workoutDay.name}
                weekDay={workoutDay.weekDay}
                coverImageUrl={workoutDay.coverImageUrl}
                estimatedDurationInSeconds={
                  workoutDay.estimatedDurationInSeconds
                }
                exercisesCount={workoutDay.exercisesCount}
              />
            ),
          )}
        </section>
      </div>

      <BottomNavBar />
    </div>
  );
}
