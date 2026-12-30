import type { City, Spot } from "../loft/schemas";
import { km, kmBetween } from "../map/route";

const IN_TOWN = 30; // km from the middle of a city

/** Where a pigeon sleeps, told by the nearest city the loft knows. */
export function sleepingPlace(at: Spot, cities: City[]): string {
  const [nearest] = cities.toSorted((a, b) => kmBetween(at, a) - kmBetween(at, b));
  if (!nearest) return "somewhere quiet"; // the cities are still on their way
  const away = kmBetween(at, nearest);
  if (away < IN_TOWN) return `in ${nearest.name}`;
  return `${km(away)} from ${nearest.name}`;
}
