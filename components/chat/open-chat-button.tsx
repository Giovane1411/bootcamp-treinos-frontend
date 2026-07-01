"use client";

import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useChatQueryState } from "@/lib/chat-query-state";

export const OpenChatButton = () => {
  const [, setChatState] = useChatQueryState();

  return (
    <Button
      type="button"
      size="icon"
      className="size-14 rounded-full"
      onClick={() => setChatState({ chat_open: true })}
    >
      <Sparkles className="size-6" />
    </Button>
  );
};
