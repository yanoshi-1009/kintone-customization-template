import { expect, test } from "vitest";
import "./index";
import { emit } from "./test/kintone";

test("returns the event when the record list is shown", async () => {
  const event = { records: [] };

  expect(await emit("app.record.index.show", event)).toBe(event);
});
