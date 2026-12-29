import type { City, Flight } from "../loft/schemas";
import { km } from "../map/route";
import { sleepingPlace } from "./sleepingPlace";

export const when = (time: string) =>
  new Date(time).toLocaleString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

/** Where a pigeon is, in a few words. */
export function whereabouts(flight: Flight, cities: City[]): string {
  const left = flight.km - flight.flownKm;
  if (flight.state === "landed") return `Landed in ${flight.to.city}`;
  if (flight.state === "roosting") return `Asleep ${sleepingPlace(flight.roosts.at, cities)}`;
  if (flight.flownKm < 1) return `Stretching its wings in ${flight.from.city}`;
  if (left < 50) return `${flight.to.city} is in sight`;
  return `${km(left)} to go`;
}
