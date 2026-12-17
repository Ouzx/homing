import { expect, test } from "vitest";
import { testFlight } from "../test/flight";
import { whereabouts } from "./whereabouts";

test.each([
  [{ flownKm: 0 }, "Stretching its wings in Lisbon"],
  [{ flownKm: 1369 }, "1,369 km to go"],
  [{ flownKm: 2700 }, "Oslo is in sight"],
  [{ flownKm: 2738, state: "landed" as const }, "Landed in Oslo"],
])("%o reads as %s", (changes, words) => {
  expect(whereabouts(testFlight(changes))).toBe(words);
});
