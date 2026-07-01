import { Calendar, Zap } from "lucide-react";

import { WEEK_DAY_LABEL } from "@/components/workout-day-card";

type RestDayCardProps = {
  weekDay: keyof typeof WEEK_DAY_LABEL;
};

export const RestDayCard = ({ weekDay }: RestDayCardProps) => {
  return (
    <div className="flex h-[110px] w-full flex-col justify-between rounded-xl bg-muted p-5">
      <div className="flex w-fit items-center justify-center gap-1 rounded-full bg-foreground/8 px-2.5 py-[5px]">
        <Calendar className="size-3.5 text-foreground" />
        <span className="text-xs font-semibold text-foreground uppercase">
          {WEEK_DAY_LABEL[weekDay]}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Zap className="size-5 text-foreground" />
        <p className="text-2xl font-semibold text-foreground">Descanso</p>
      </div>
    </div>
  );
};
