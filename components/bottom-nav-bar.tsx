import dayjs from "dayjs";
import { Calendar, ChartNoAxesColumn, House, UserRound } from "lucide-react";
import Link from "next/link";

import { getHomeData } from "@/app/_lib/api/fetch-generated";
import { OpenChatButton } from "@/components/chat/open-chat-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BottomNavBarProps = {
  active?: "calendar" | "stats";
};

export const BottomNavBar = async ({ active }: BottomNavBarProps) => {
  const homeDataResponse = await getHomeData(dayjs().format("YYYY-MM-DD"));

  const todayWorkoutDay =
    homeDataResponse.status === 200
      ? homeDataResponse.data.todayWorkoutDay
      : null;

  const todayWorkoutHref = todayWorkoutDay
    ? `/workout-plans/${todayWorkoutDay.workoutPlanId}/days/${todayWorkoutDay.id}`
    : undefined;

  const isCalendarActive = active === "calendar";
  const isStatsActive = active === "stats";

  return (
    <nav className="sticky bottom-0 z-10 flex w-full items-center justify-center gap-6 rounded-t-[20px] border border-border bg-background px-6 py-4">
      <Button asChild variant="ghost" size="icon" className="size-12">
        <Link href="/">
          <House className="size-6" />
        </Link>
      </Button>

      <Button
        asChild={!!todayWorkoutHref}
        variant="ghost"
        size="icon"
        className={cn(
          "size-12",
          isCalendarActive && "bg-primary/10 text-primary",
        )}
      >
        {todayWorkoutHref ? (
          <Link href={todayWorkoutHref}>
            <Calendar className="size-6" />
          </Link>
        ) : (
          <Calendar className="size-6" />
        )}
      </Button>

      <OpenChatButton />

      <Button
        asChild
        variant="ghost"
        size="icon"
        className={cn("size-12", isStatsActive && "bg-primary/10 text-primary")}
      >
        <Link href="/stats">
          <ChartNoAxesColumn className="size-6" />
        </Link>
      </Button>

      <Button variant="ghost" size="icon" className="size-12">
        <UserRound className="size-6" />
      </Button>
    </nav>
  );
};
