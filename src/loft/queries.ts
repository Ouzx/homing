import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { ask, LoftError } from "./ask";
import { City, type Draft, Flight, Letter, Pigeon } from "./schemas";

export const citiesQuery = queryOptions({
  queryKey: ["cities"],
  queryFn: () => ask("/cities", z.array(City)),
  staleTime: Infinity,
});

export const pigeonsQuery = queryOptions({
  queryKey: ["pigeons"],
  queryFn: () => ask("/pigeons", z.array(Pigeon)),
  staleTime: Infinity,
});

export const flightQuery = (id: string) =>
  queryOptions({
    queryKey: ["flight", id],
    queryFn: () => ask(`/flights/${encodeURIComponent(id)}`, Flight),
    refetchInterval: ({ state }) => nextLook(state.data, state.error),
  });

export const letterQuery = (flight: Flight) =>
  queryOptions({
    queryKey: ["letter", flight.id],
    queryFn: () => ask(`/letters/${encodeURIComponent(flight.id)}`, Letter),
    enabled: mayRead(flight),
    staleTime: Infinity,
  });

export const sendLetter = mutationOptions({
  mutationFn: (draft: Draft) =>
    ask("/letters", Flight, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
    }),
});

/** Whether the words may be asked for. The loft refuses too, but we don't even try. */
export function mayRead(flight: Flight): boolean {
  return flight.state === "landed";
}

/** How long until we look at a flight again, in ms, or false for never. */
export function nextLook(flight: Flight | undefined, error: Error | null): number | false {
  if (error instanceof LoftError && error.status === 404) return false;
  if (error) return 10_000;
  if (flight?.state === "landed") return false;
  if (flight?.state === "roosting") return 10_000;
  return 2_000;
}
