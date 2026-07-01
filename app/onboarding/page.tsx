import Link from "next/link";

import { Button } from "@/components/ui/button";

import { OnboardingChat } from "./_components/onboarding-chat";

export default function OnboardingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <div className="flex items-center justify-end border-b border-border p-5">
        <Button asChild className="rounded-full">
          <Link href="/">Acessar FIT.AI</Link>
        </Button>
      </div>

      <OnboardingChat />
    </div>
  );
}
