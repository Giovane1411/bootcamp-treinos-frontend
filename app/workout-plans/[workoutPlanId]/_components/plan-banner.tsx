import { Goal } from "lucide-react";
import Image from "next/image";

type PlanBannerProps = {
  name: string;
};

export const PlanBanner = ({ name }: PlanBannerProps) => {
  return (
    <div className="relative flex h-[296px] w-full shrink-0 flex-col items-start justify-between overflow-hidden rounded-b-[20px] px-5 pt-5 pb-10">
      <Image
        src="/workout-plan-banner.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(238deg,transparent_0%,color-mix(in_oklch,var(--foreground)_80%,transparent)_100%)]" />

      <p className="relative font-anton text-[22px] leading-[1.15] text-background uppercase">
        Fit.ai
      </p>

      <div className="relative flex flex-col items-start gap-3">
        <div className="flex w-fit items-center justify-center gap-1 rounded-full bg-primary px-2.5 py-[5px]">
          <Goal className="size-4 text-primary-foreground" />
          <span className="text-xs font-semibold text-primary-foreground uppercase">
            {name}
          </span>
        </div>
        <p className="text-2xl leading-[1.05] font-semibold text-background">
          Plano de Treino
        </p>
      </div>
    </div>
  );
};
