import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ChatMessageBubbleProps = {
  role: "user" | "assistant";
  children: ReactNode;
};

export const ChatMessageBubble = ({
  role,
  children,
}: ChatMessageBubbleProps) => {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex w-full",
        isUser ? "justify-end pl-[60px]" : "justify-start pr-[60px]",
      )}
    >
      <div
        className={cn(
          "rounded-xl p-3 text-sm leading-[1.4]",
          isUser
            ? "bg-primary text-primary-foreground"
            : "w-full bg-secondary text-foreground",
        )}
      >
        {children}
      </div>
    </div>
  );
};
