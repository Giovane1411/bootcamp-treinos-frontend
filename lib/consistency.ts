type DayConsistency =
  | {
      workoutDayCompleted: boolean;
      workoutDayStarted: boolean;
    }
  | undefined;

export const getConsistencyCellClassName = (dayConsistency: DayConsistency) => {
  if (dayConsistency?.workoutDayCompleted) return "bg-primary";
  if (dayConsistency?.workoutDayStarted) return "bg-primary/20";
  return "border border-border";
};
