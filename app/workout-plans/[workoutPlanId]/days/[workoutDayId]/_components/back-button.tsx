"use client";

import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

export const BackButton = () => {
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-6 p-0"
      onClick={() => router.back()}
    >
      <ChevronLeft className="size-6" />
    </Button>
  );
};
