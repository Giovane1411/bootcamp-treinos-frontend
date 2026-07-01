"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessageBubble } from "@/components/chat/chat-message-bubble";
import { ChatMessageList } from "@/components/chat/chat-message-list";
import { Button } from "@/components/ui/button";

export const OnboardingChat = () => {
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/ai" }),
  });

  const isSending = status === "submitted" || status === "streaming";

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <ChatHeader />

      <div className="flex flex-1 flex-col gap-5 overflow-y-auto pt-5">
        <ChatMessageList
          messages={messages}
          emptyState={
            <div className="flex flex-col gap-5 px-5">
              <ChatMessageBubble role="assistant">
                Bem-vindo ao FIT.AI! 🎉
              </ChatMessageBubble>
              <ChatMessageBubble role="assistant">
                O app que vai transformar a forma como você treina. Aqui você
                monta seu plano de treino personalizado, acompanha sua evolução
                com estatísticas detalhadas e conta com uma IA disponível 24h
                para te guiar em cada exercício.
              </ChatMessageBubble>
              <ChatMessageBubble role="assistant">
                Tudo pensado para você alcançar seus objetivos de forma
                inteligente e consistente.
              </ChatMessageBubble>
              <ChatMessageBubble role="assistant">
                Vamos configurar seu perfil?
              </ChatMessageBubble>

              <div className="flex w-full justify-end pl-[60px]">
                <Button
                  type="button"
                  className="h-auto rounded-xl p-3 text-sm font-normal"
                  onClick={() => sendMessage({ text: "Começar!" })}
                >
                  Começar!
                </Button>
              </div>
            </div>
          }
        />
      </div>

      <ChatInput
        disabled={isSending}
        onSend={(text) => sendMessage({ text })}
      />
    </div>
  );
};
