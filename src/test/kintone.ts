import { vi } from "vitest";

type Handler = (event: unknown) => unknown;

const handlers = new Map<string, Handler[]>();

const on = (types: string | string[], handler: Handler) => {
  for (const type of [types].flat()) {
    handlers.set(type, [...(handlers.get(type) ?? []), handler]);
  }
};

vi.stubGlobal("kintone", {
  events: { on },
  getLoginUser: () => ({ language: "en" })
});

/** Runs the handlers registered for an event and returns what the last one returned */
export const emit = async (type: string, event: unknown) => {
  const registered = handlers.get(type);
  if (!registered) throw new Error(`No handler is registered for ${type}`);

  let result: unknown;
  for (const handler of registered) {
    result = await handler(event);
  }
  return result;
};
