import { km } from "../map/route";

/** What to expect before a pigeon is picked: from the loft's fastest to its slowest. */
export function flyingTime(distance: number, pigeons: { kmh: number }[]): string {
  if (pigeons.length === 0) return km(distance);
  const speeds = pigeons.map(({ kmh }) => kmh);
  const fast = Math.ceil(distance / Math.max(...speeds));
  const slow = Math.ceil(distance / Math.min(...speeds));
  const hours = fast === slow ? `${slow}` : `${fast} to ${slow}`;
  return `${km(distance)}: ${hours} ${slow === 1 ? "hour" : "hours"} on the wing.`;
}
