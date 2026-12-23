import { expect, test } from "vitest";
import { kmBetween, point } from "./route";
import { mixViews, projectionOf, viewOf } from "./view";

const tokyo = { city: "Tokyo", lat: 35.68, lon: 139.69 };
const lima = { city: "Lima", lat: -12.05, lon: -77.04 };
const paris = { city: "Paris", lat: 48.86, lon: 2.35 };
const berlin = { city: "Berlin", lat: 52.52, lon: 13.4 };
const size = { width: 800, height: 500 };

test.each([
  [tokyo, lima],
  [paris, berlin],
  [paris, tokyo],
])("both ends of a route are on the map", (from, to) => {
  const projection = projectionOf(viewOf({ from, to }, size));
  for (const end of [from, to]) {
    const [x, y] = projection(point(end)) ?? [-1, -1];
    expect(x).toBeGreaterThan(0);
    expect(x).toBeLessThan(size.width);
    expect(y).toBeGreaterThan(0);
    expect(y).toBeLessThan(size.height);
  }
});

test("the map turns the short way round, over the date line", () => {
  const view = { scale: 100, x: 0, y: 0 };
  expect(mixViews({ ...view, turn: 170 }, { ...view, turn: -170 }, 0.5).turn).toBe(180);
});

test("Paris to Berlin is about 880 km", () => {
  expect(kmBetween(paris, berlin)).toBeCloseTo(878, -1);
});
