"use client";

import type { UIMessage } from "ai";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { Streamdown } from "streamdown";

import { ChatMessageBubble } from "./chat-message-bubble";

type ChatMessageListProps = {
  messages: UIMessage[];
  emptyState?: ReactNode;
};

export const ChatMessageList = ({
  messages,
  emptyState,
}: ChatMessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  if (messages.length === 0) return <>{emptyState}</>;

  return (
    <div className="flex flex-col gap-5 px-5">
      {messages.map((message) => (
        <ChatMessageBubble
          key={message.id}
          role={message.role === "user" ? "user" : "assistant"}
        >
          {message.parts.map((part, index) =>
            part.type === "text" ? (
              <Streamdown key={index}>{part.text}</Streamdown>
            ) : null,
          )}
        </ChatMessageBubble>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};
