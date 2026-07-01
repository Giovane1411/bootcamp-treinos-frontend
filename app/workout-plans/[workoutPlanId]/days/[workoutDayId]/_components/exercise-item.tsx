import { Zap } from "lucide-react";

import type { GetWorkoutDay200ExercisesItem } from "@/app/_lib/api/fetch-generated";

import { ExerciseHelpButton } from "./exercise-help-button";

type ExerciseItemProps = {
  exercise: GetWorkoutDay200ExercisesItem;
};

export const ExerciseItem = ({ exercise }: ExerciseItemProps) => {
  return (
    <div className="flex w-full items-start justify-center rounded-xl border border-border p-4">
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex w-full items-center justify-between">
          <p className="text-base font-semibold text-foreground">
            {exercise.name}
          </p>
          <ExerciseHelpButton exerciseName={exercise.name} />
        </div>

        <div className="flex items-start gap-1.5">
          <span className="rounded-full bg-muted px-2.5 py-[5px] text-xs font-semibold text-muted-foreground uppercase">
            {exercise.sets} séries
          </span>
          <span className="rounded-full bg-muted px-2.5 py-[5px] text-xs font-semibold text-muted-foreground uppercase">
            {exercise.reps} reps
          </span>
          <span className="flex items-center gap-1 rounded-full bg-muted px-2.5 py-[5px] text-xs font-semibold text-muted-foreground uppercase">
            <Zap className="size-3.5" />
            {exercise.restTimeInSeconds}s
          </span>
        </div>
      </div>
    </div>
  );
};
