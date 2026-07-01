"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { useChatQueryState } from "@/lib/chat-query-state";

import { ChatHeader } from "./chat-header";
import { ChatInput } from "./chat-input";
import { ChatMessageBubble } from "./chat-message-bubble";
import { ChatMessageList } from "./chat-message-list";
import { ChatSuggestions } from "./chat-suggestions";

const SUGGESTIONS = ["Monte meu plano de treino"];

export const ChatWidget = () => {
  const [{ chat_open, chat_initial_message }, setChatState] =
    useChatQueryState();
  const hasSentInitialMessage = useRef(false);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/ai" }),
  });

  useEffect(() => {
    if (chat_open && chat_initial_message && !hasSentInitialMessage.current) {
      hasSentInitialMessage.current = true;
      sendMessage({ text: chat_initial_message });
      setChatState({ chat_initial_message: null });
    }
  }, [chat_open, chat_initial_message, sendMessage, setChatState]);

  if (!chat_open) return null;

  const handleClose = () => setChatState({ chat_open: false });
  const isSending = status === "submitted" || status === "streaming";

  return (
    <div className="fixed inset-0 z-50 flex justify-center px-4 pt-40 pb-4">
      <Button
        type="button"
        variant="ghost"
        aria-label="Fechar chat"
        className="absolute inset-0 size-auto rounded-none bg-foreground/30 hover:bg-foreground/30"
        onClick={handleClose}
      />

      <div className="relative flex w-full max-w-[361px] flex-1 flex-col overflow-hidden rounded-[20px] bg-background">
        <ChatHeader onClose={handleClose} />

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto pt-5">
          <ChatMessageList
            messages={messages}
            emptyState={
              <>
                <div className="flex flex-col gap-5 px-5">
                  <ChatMessageBubble role="assistant">
                    Olá! Sou sua IA personal. Como posso ajudar com seu treino
                    hoje?
                  </ChatMessageBubble>
                </div>

                <ChatSuggestions
                  suggestions={SUGGESTIONS}
                  onSelect={(suggestion) => sendMessage({ text: suggestion })}
                />
              </>
            }
          />
        </div>

        <ChatInput
          disabled={isSending}
          onSend={(text) => sendMessage({ text })}
        />
      </div>
    </div>
  );
};
