import { Flame } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

type StreakBannerProps = {
  workoutStreak: number;
};

export const StreakBanner = ({ workoutStreak }: StreakBannerProps) => {
  const isActive = workoutStreak > 0;

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-xl px-5 py-10">
      <Image
        src={
          isActive ? "/streak-banner-active.png" : "/streak-banner-inactive.png"
        }
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />

      <div className="relative flex flex-col items-center gap-3">
        <div className="flex items-center justify-center rounded-full border border-background/12 bg-background/12 p-3 backdrop-blur-sm">
          <Flame
            className={cn(
              "size-8",
              isActive
                ? "fill-streak text-streak"
                : "fill-background text-background",
            )}
          />
        </div>

        <div className="flex flex-col items-center gap-1 text-center text-background">
          <p className="text-5xl leading-[0.95] font-semibold">
            {workoutStreak} dias
          </p>
          <p className="text-base text-background/60">Sequência Atual</p>
        </div>
      </div>
    </div>
  );
};
