"use client";

import { CircleHelp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useChatQueryState } from "@/lib/chat-query-state";

type ExerciseHelpButtonProps = {
  exerciseName: string;
};

export const ExerciseHelpButton = ({
  exerciseName,
}: ExerciseHelpButtonProps) => {
  const [, setChatState] = useChatQueryState();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-5"
      onClick={() =>
        setChatState({
          chat_open: true,
          chat_initial_message: `Como executar o exercício ${exerciseName} corretamente?`,
        })
      }
    >
      <CircleHelp className="size-5 text-muted-foreground" />
    </Button>
  );
};
