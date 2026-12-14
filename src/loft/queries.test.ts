import { expect, test } from "vitest";
import { testFlight } from "../test/flight";
import { LoftError } from "./ask";
import { nextLook } from "./queries";

test("we look often in the air, seldom at a silent loft, and never again after landing", () => {
  expect(nextLook(testFlight(), null)).toBe(2_000);
  expect(nextLook(undefined, null)).toBe(2_000);
  expect(nextLook(testFlight(), new LoftError(0, "Nobody answers."))).toBe(10_000);
  expect(nextLook(undefined, new LoftError(404, "No such letter."))).toBe(false);
  expect(nextLook(testFlight({ state: "landed" }), null)).toBe(false);
});
