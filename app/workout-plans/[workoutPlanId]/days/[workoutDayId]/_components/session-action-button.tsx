"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/ui/button";

import {
  completeWorkoutSessionAction,
  startWorkoutSessionAction,
} from "../actions";

type SessionActionButtonProps =
  | { status: "completed" }
  | { status: "not-started"; workoutPlanId: string; workoutDayId: string }
  | {
      status: "in-progress";
      workoutPlanId: string;
      workoutDayId: string;
      sessionId: string;
    };

export const SessionActionButton = (props: SessionActionButtonProps) => {
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (props.status === "completed") {
    return (
      <Button
        type="button"
        variant="ghost"
        disabled
        className="rounded-full font-semibold text-background hover:bg-transparent hover:text-background"
      >
        Concluído!
      </Button>
    );
  }

  if (props.status === "not-started") {
    const { workoutPlanId, workoutDayId } = props;

    return (
      <div className="flex flex-col items-end gap-1">
        <Button
          type="button"
          disabled={isPending}
          className="rounded-full font-semibold"
          onClick={() => {
            setErrorMessage(null);
            startTransition(async () => {
              const result = await startWorkoutSessionAction(
                workoutPlanId,
                workoutDayId,
              );
              if (result.error) setErrorMessage(result.error);
            });
          }}
        >
          Iniciar Treino
        </Button>
        {errorMessage && (
          <p className="text-xs text-destructive">{errorMessage}</p>
        )}
      </div>
    );
  }

  const { workoutPlanId, workoutDayId, sessionId } = props;

  return (
    <div className="flex w-full flex-col gap-2">
      <Button
        type="button"
        variant="outline"
        disabled={isPending}
        className="w-full rounded-full font-semibold"
        onClick={() => {
          setErrorMessage(null);
          startTransition(async () => {
            const result = await completeWorkoutSessionAction(
              workoutPlanId,
              workoutDayId,
              sessionId,
            );
            if (result.error) setErrorMessage(result.error);
          });
        }}
      >
        Marcar como concluído
      </Button>
      {errorMessage && (
        <p className="text-center text-sm text-destructive">{errorMessage}</p>
      )}
    </div>
  );
};
