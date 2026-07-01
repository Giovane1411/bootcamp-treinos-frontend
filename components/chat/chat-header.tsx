import { Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";

type ChatHeaderProps = {
  onClose?: () => void;
};

export const ChatHeader = ({ onClose }: ChatHeaderProps) => {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-border p-5">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center rounded-full border border-primary/8 bg-primary/8 p-3">
          <Sparkles className="size-[18px] text-primary" />
        </div>
        <div className="flex flex-col items-start gap-1.5">
          <p className="text-base font-semibold text-foreground">Coach AI</p>
          <div className="flex items-center gap-1">
            <span className="size-2 rounded-full bg-online" />
            <span className="text-xs text-primary">Online</span>
          </div>
        </div>
      </div>

      {onClose && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-6 p-0"
          onClick={onClose}
        >
          <X className="size-6" />
        </Button>
      )}
    </div>
  );
};
