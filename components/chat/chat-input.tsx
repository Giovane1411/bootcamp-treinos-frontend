"use client";

import { ArrowUp } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatInputProps = {
  onSend: (text: string) => void;
  disabled?: boolean;
};

export const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [value, setValue] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const trimmedValue = value.trim();
    if (!trimmedValue) return;

    onSend(trimmedValue);
    setValue("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 border-t border-border p-5"
    >
      <Input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Digite sua mensagem"
        disabled={disabled}
        className="flex-1 rounded-full border-border bg-muted px-4 py-3 text-sm"
      />
      <Button
        type="submit"
        size="icon"
        disabled={disabled || !value.trim()}
        className="size-[42px] shrink-0 rounded-full"
      >
        <ArrowUp className="size-5" />
      </Button>
    </form>
  );
};
