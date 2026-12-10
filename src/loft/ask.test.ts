import { expect, test, vi } from "vitest";
import { ask } from "./ask";
import { City } from "./schemas";

const answer = (body: string, status = 200) =>
  vi.stubGlobal("fetch", async () => new Response(body, { status }));

test("the loft's own words come through when it refuses", async () => {
  answer('{"error":"From and to are the same city."}', 422);
  await expect(ask("/letters", City)).rejects.toThrow("From and to are the same city.");
});

test("a silent loft is said in our words", async () => {
  answer("", 500);
  await expect(ask("/cities", City)).rejects.toThrow("Nobody answers at the loft.");
});

test("an answer of another shape is refused", async () => {
  answer('{"name":"Oslo","lat":"north"}');
  await expect(ask("/cities", City)).rejects.toThrow();
});
