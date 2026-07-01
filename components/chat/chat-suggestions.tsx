import { Button } from "@/components/ui/button";

type ChatSuggestionsProps = {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
};

export const ChatSuggestions = ({
  suggestions,
  onSelect,
}: ChatSuggestionsProps) => {
  return (
    <div className="flex gap-2.5 overflow-x-auto px-5 py-3">
      {suggestions.map((suggestion) => (
        <Button
          key={suggestion}
          type="button"
          variant="ghost"
          className="h-auto shrink-0 rounded-full bg-primary/[14%] px-4 py-2 text-sm font-normal whitespace-nowrap text-foreground hover:bg-primary/[14%]"
          onClick={() => onSelect(suggestion)}
        >
          {suggestion}
        </Button>
      ))}
    </div>
  );
};
