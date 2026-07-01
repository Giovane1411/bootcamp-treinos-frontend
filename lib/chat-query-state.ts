import { parseAsBoolean, parseAsString, useQueryStates } from "nuqs";

export const useChatQueryState = () =>
  useQueryStates({
    chat_open: parseAsBoolean.withDefault(false),
    chat_initial_message: parseAsString,
  });
