import { useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Desk } from "./desk/Desk";
import { Letters } from "./letters/Letters";
import { OpenLetter } from "./letters/OpenLetter";
import { useKept } from "./letters/useKept";
import { citiesQuery, flightQuery } from "./loft/queries";
import type { City, Draft, Flight } from "./loft/schemas";
import type { Place, Route } from "./map/route";
import { WorldMap } from "./map/WorldMap";

const BLANK: Draft = { from: { name: "", city: "" }, to: { name: "", city: "" }, words: "" };

/** The desk on one side, the map on the other, and the letters sent so far under it. */
export function App() {
  const client = useQueryClient();
  const { ids, keep, forget } = useKept();
  const [draft, setDraft] = useState(BLANK);
  const [openId, setOpenId] = useState<string | null>(null);
  const [freshId, setFreshId] = useState<string | null>(null);

  const { data: cities = [] } = useQuery(citiesQuery);
  const flights = useQueries({ queries: ids.map(flightQuery) });
  const letters = ids.map((id, i) => ({
    id,
    data: flights[i]?.data,
    error: flights[i]?.error ?? null,
  }));
  const flight = letters.find(({ id }) => id === openId)?.data;
  const route = flight ?? routeOf(draft, cities);

  function sent(flight: Flight) {
    client.setQueryData(flightQuery(flight.id).queryKey, flight);
    keep(flight.id);
    setFreshId(flight.id);
    setOpenId(flight.id);
    // The sender stays the same, more often than not.
    setDraft({ ...BLANK, from: draft.from });
  }

  return (
    <>
      <div className="writing">
        {flight ? (
          <OpenLetter
            key={flight.id}
            cities={cities}
            flight={flight}
            fresh={flight.id === freshId}
            onClose={() => setOpenId(null)}
          />
        ) : (
          <Desk cities={cities} draft={draft} route={route} onDraft={setDraft} onSent={sent} />
        )}
      </div>
      <WorldMap cities={cities} route={route} flight={flight} />
      <Letters
        cities={cities}
        letters={letters}
        openId={openId}
        onOpen={setOpenId}
        onForget={forget}
      />
    </>
  );
}

/** The way a draft would go, once both its cities are picked. */
function routeOf({ from, to }: Draft, cities: City[]): Route | null {
  const place = (name: string): Place | undefined => {
    const city = cities.find((city) => city.name === name);
    return city && { ...city, city: name };
  };
  const start = place(from.city);
  const end = place(to.city);
  return start && end ? { from: start, to: end } : null;
}
