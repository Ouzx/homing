import { mutationOptions, queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { ask } from "./ask";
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

export const sendLetter = mutationOptions({
  mutationFn: (draft: Draft) =>
    ask("/letters", Flight, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
    }),
});
