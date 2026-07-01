import { Calendar, Dumbbell, Timer } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const WEEK_DAY_LABEL = {
  MONDAY: "Segunda",
  TUESDAY: "Terça",
  WEDNESDAY: "Quarta",
  THURSDAY: "Quinta",
  FRIDAY: "Sexta",
  SATURDAY: "Sábado",
  SUNDAY: "Domingo",
} as const;

type WorkoutDayCardProps = {
  href?: string;
  name: string;
  weekDay: keyof typeof WEEK_DAY_LABEL;
  coverImageUrl?: string;
  estimatedDurationInSeconds: number;
  exercisesCount: number;
  action?: ReactNode;
};

export const WorkoutDayCard = ({
  href,
  name,
  weekDay,
  coverImageUrl,
  estimatedDurationInSeconds,
  exercisesCount,
  action,
}: WorkoutDayCardProps) => {
  const durationInMinutes = Math.round(estimatedDurationInSeconds / 60);
  const className =
    "relative flex h-[200px] w-full flex-col items-start justify-between overflow-hidden rounded-xl p-5";

  const titleAndMeta = (
    <div className="flex flex-col items-start gap-2">
      <p className="text-2xl font-semibold text-background">{name}</p>
      <div className="flex items-start gap-2">
        <div className="flex items-center justify-center gap-1">
          <Timer className="size-3.5 text-background/70" />
          <span className="text-xs text-background/70">
            {durationInMinutes}min
          </span>
        </div>
        <div className="flex items-center justify-center gap-1">
          <Dumbbell className="size-3.5 text-background/70" />
          <span className="text-xs text-background/70">
            {exercisesCount} exercícios
          </span>
        </div>
      </div>
    </div>
  );

  const content = (
    <>
      <Image
        src={coverImageUrl || "/workout-day-fallback-cover.png"}
        alt={name}
        fill
        sizes="(max-width: 640px) 100vw, 640px"
        className="object-cover"
      />

      <div className="relative flex items-center justify-center gap-1 rounded-full bg-background/16 px-2.5 py-[5px] backdrop-blur-sm">
        <Calendar className="size-3.5 text-background" />
        <span className="text-xs font-semibold text-background uppercase">
          {WEEK_DAY_LABEL[weekDay]}
        </span>
      </div>

      {action ? (
        <div className="relative flex w-full items-end justify-between">
          {titleAndMeta}
          {action}
        </div>
      ) : (
        <div className="relative">{titleAndMeta}</div>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
};
