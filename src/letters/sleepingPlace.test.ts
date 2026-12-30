import { expect, test } from "vitest";
import { sleepingPlace } from "./sleepingPlace";

const cities = [
  { name: "Paris", lat: 48.86, lon: 2.35 },
  { name: "Berlin", lat: 52.52, lon: 13.4 },
];

test("a pigeon sleeps in a city, near one, or somewhere quiet", () => {
  expect(sleepingPlace({ lat: 48.9, lon: 2.4 }, cities)).toBe("in Paris");
  expect(sleepingPlace({ lat: 51.5, lon: 13.4 }, cities)).toBe("113 km from Berlin");
  expect(sleepingPlace({ lat: 51.5, lon: 13.4 }, [])).toBe("somewhere quiet");
});
