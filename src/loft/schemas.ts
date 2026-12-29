import { z } from "zod";

// What the loft sends, checked at the door. Anything we don't name is dropped.

const Spot = z.object({ lat: z.number(), lon: z.number() });
const Person = z.object({ name: z.string(), city: z.string() });
const Address = Person.extend(Spot.shape);

export const City = Spot.extend({ name: z.string() });
export const Pigeon = z.object({ name: z.string(), kmh: z.number(), trait: z.string() });

const AnyFlight = z.object({
  id: z.string(),
  pigeon: Pigeon,
  from: Address,
  to: Address,
  left: z.iso.datetime(),
  lands: z.iso.datetime(),
  km: z.number(),
  flownKm: z.number(),
  at: Spot,
});

/** A sleeping pigeon comes with its roost: where it is, and until when. */
export const Flight = z.discriminatedUnion("state", [
  AnyFlight.extend({ state: z.enum(["flying", "landed"]) }),
  AnyFlight.extend({
    state: z.literal("roosting"),
    roosts: z.object({ at: Spot, until: z.iso.datetime() }),
  }),
]);

export const Letter = z.object({
  id: z.string(),
  from: Person,
  to: Person,
  words: z.string(),
  left: z.iso.datetime(),
  landed: z.iso.datetime(),
});

export type Spot = z.infer<typeof Spot>;
export type City = z.infer<typeof City>;
export type Flight = z.infer<typeof Flight>;
export type Letter = z.infer<typeof Letter>;
export type Draft = Pick<Letter, "from" | "to" | "words">;
