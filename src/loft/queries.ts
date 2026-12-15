import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { ask, LoftError } from "./ask";
import { City, type Draft, Flight, Pigeon } from "./schemas";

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

export const sendLetter = mutationOptions({
  mutationFn: (draft: Draft) =>
    ask("/letters", Flight, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
    }),
});

/** How long until we look at a flight again, in ms, or false for never. */
export function nextLook(flight: Flight | undefined, error: Error | null): number | false {
  if (error instanceof LoftError && error.status === 404) return false;
  if (error) return 10_000;
  if (flight?.state === "landed") return false;
  return 2_000;
}
