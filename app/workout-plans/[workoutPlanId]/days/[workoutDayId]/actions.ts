"use server";

import dayjs from "dayjs";
import { revalidatePath } from "next/cache";

import {
  completeWorkoutSession,
  startWorkoutSession,
} from "@/app/_lib/api/fetch-generated";

export const startWorkoutSessionAction = async (
  workoutPlanId: string,
  workoutDayId: string,
) => {
  const response = await startWorkoutSession(workoutPlanId, workoutDayId);

  if (response.status !== 201) {
    return { error: response.data.error };
  }

  revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
  return { error: null };
};

export const completeWorkoutSessionAction = async (
  workoutPlanId: string,
  workoutDayId: string,
  sessionId: string,
) => {
  const response = await completeWorkoutSession(
    workoutPlanId,
    workoutDayId,
    sessionId,
    { completedAt: dayjs().toISOString() },
  );

  if (response.status !== 200) {
    return { error: response.data.error };
  }

  revalidatePath(`/workout-plans/${workoutPlanId}/days/${workoutDayId}`);
  return { error: null };
};
