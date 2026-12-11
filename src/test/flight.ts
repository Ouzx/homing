import type { Flight } from "../loft/schemas";

/** A flight from Lisbon to Oslo, halfway unless told otherwise. */
export const testFlight = (changes: Partial<Flight> = {}): Flight => ({
  id: "7",
  state: "flying",
  pigeon: { name: "Crouton", kmh: 61, trait: "Slow, but has never lost a letter" },
  from: { name: "Ines", city: "Lisbon", lat: 38.72, lon: -9.14 },
  to: { name: "Aksel", city: "Oslo", lat: 59.91, lon: 10.75 },
  left: "2026-12-14T08:00:00Z",
  lands: "2026-12-16T05:00:00Z",
  km: 2738,
  flownKm: 1369,
  at: { lat: 49.8, lon: -1.4 },
  ...changes,
});
