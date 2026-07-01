import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type StatCardProps = {
  icon: LucideIcon;
  value: string;
  label: string;
  className?: string;
};

export const StatCard = ({
  icon: Icon,
  value,
  label,
  className,
}: StatCardProps) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-5 rounded-xl bg-primary/8 p-5",
        className,
      )}
    >
      <div className="flex items-center justify-center rounded-full bg-primary/8 p-[9px]">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="flex flex-col items-center gap-1.5 text-center">
        <p className="text-2xl font-semibold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
};
