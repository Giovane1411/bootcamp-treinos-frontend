import Image from "next/image";

import { Button } from "@/components/ui/button";

type HomeBannerProps = {
  userName?: string;
};

export const HomeBanner = ({ userName }: HomeBannerProps) => {
  return (
    <div className="relative flex h-[296px] w-full shrink-0 flex-col items-start justify-between overflow-hidden rounded-b-[20px] px-5 pt-5 pb-10">
      <Image
        src="/home-banner.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(242deg,transparent_34%,var(--foreground)_100%)]" />

      <p className="relative font-anton text-[22px] leading-[1.15] text-background uppercase">
        Fit.ai
      </p>

      <div className="relative flex w-full items-end justify-between">
        <div className="flex flex-col items-start gap-1.5">
          <p className="text-2xl leading-[1.05] font-semibold text-background">
            Olá{userName ? `, ${userName}` : ""}
          </p>
          <p className="text-sm text-background/70">Bora treinar hoje?</p>
        </div>

        <Button className="rounded-full font-semibold">Bora!</Button>
      </div>
    </div>
  );
};
