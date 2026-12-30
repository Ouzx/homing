import { expect, test } from "vitest";
import { nightFlight, testFlight } from "../test/flight";
import { whereabouts } from "./whereabouts";

test.each([
  [{ flownKm: 0 }, "Stretching its wings in Lisbon"],
  [{ flownKm: 1369 }, "1,369 km to go"],
  [{ flownKm: 2700 }, "Oslo is in sight"],
  [{ flownKm: 2738, state: "landed" as const }, "Landed in Oslo"],
])("%o reads as %s", (changes, words) => {
  expect(whereabouts(testFlight(changes), [])).toBe(words);
});

test("a sleeping pigeon is told by the nearest city", () => {
  const paris = { name: "Paris", lat: 48.86, lon: 2.35 };
  expect(whereabouts(nightFlight, [paris])).toBe("Asleep 291 km from Paris");
});
