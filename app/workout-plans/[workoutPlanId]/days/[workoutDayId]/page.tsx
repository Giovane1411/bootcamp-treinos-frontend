import dayjs from "dayjs";
import { notFound, redirect } from "next/navigation";

import { getWorkoutDay } from "@/app/_lib/api/fetch-generated";
import { requireOnboarding } from "@/app/_lib/require-onboarding";
import { BottomNavBar } from "@/components/bottom-nav-bar";
import { WEEK_DAY_LABEL, WorkoutDayCard } from "@/components/workout-day-card";

import { BackButton } from "./_components/back-button";
import { ExerciseItem } from "./_components/exercise-item";
import { SessionActionButton } from "./_components/session-action-button";

const WEEK_DAY_BY_DAYJS_INDEX = [
  "SUNDAY",
  "MONDAY",
  "TUESDAY",
  "WEDNESDAY",
  "THURSDAY",
  "FRIDAY",
  "SATURDAY",
] as const;

type WorkoutDayPageProps = {
  params: Promise<{ workoutPlanId: string; workoutDayId: string }>;
};

export default async function WorkoutDayPage({ params }: WorkoutDayPageProps) {
  await requireOnboarding();

  const { workoutPlanId, workoutDayId } = await params;

  const workoutDayResponse = await getWorkoutDay(workoutPlanId, workoutDayId);

  if (workoutDayResponse.status === 401) {
    redirect("/auth");
  }

  if (workoutDayResponse.status === 404) {
    notFound();
  }

  if (workoutDayResponse.status !== 200) {
    throw new Error(workoutDayResponse.data.error);
  }

  const workoutDay = workoutDayResponse.data;
  const exercises = [...workoutDay.exercises].sort((a, b) => a.order - b.order);

  const activeSession = workoutDay.sessions.find(
    (session) => !session.completedAt,
  );
  const hasCompletedSession = workoutDay.sessions.some(
    (session) => session.completedAt,
  );

  const isToday = workoutDay.weekDay === WEEK_DAY_BY_DAYJS_INDEX[dayjs().day()];
  const title = isToday ? "Treino de Hoje" : WEEK_DAY_LABEL[workoutDay.weekDay];

  const heroAction = activeSession ? undefined : hasCompletedSession ? (
    <SessionActionButton status="completed" />
  ) : (
    <SessionActionButton
      status="not-started"
      workoutPlanId={workoutPlanId}
      workoutDayId={workoutDayId}
    />
  );

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <div className="flex flex-1 flex-col">
        <section className="flex flex-col gap-5 p-5">
          <div className="flex items-center justify-between">
            <BackButton />
            <h1 className="text-lg font-semibold text-foreground">{title}</h1>
            <div className="size-6" />
          </div>

          <WorkoutDayCard
            name={workoutDay.name}
            weekDay={workoutDay.weekDay}
            coverImageUrl={workoutDay.coverImageUrl}
            estimatedDurationInSeconds={workoutDay.estimatedDurationInSeconds}
            exercisesCount={exercises.length}
            action={heroAction}
          />

          <div className="flex flex-col gap-3">
            {exercises.map((exercise) => (
              <ExerciseItem key={exercise.id} exercise={exercise} />
            ))}
          </div>

          {activeSession && (
            <SessionActionButton
              status="in-progress"
              workoutPlanId={workoutPlanId}
              workoutDayId={workoutDayId}
              sessionId={activeSession.id}
            />
          )}
        </section>
      </div>

      <BottomNavBar active="calendar" />
    </div>
  );
}
