import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Desk } from "./desk/Desk";
import { citiesQuery, flightQuery } from "./loft/queries";
import type { City, Draft, Flight } from "./loft/schemas";
import type { Place, Route } from "./map/route";
import { WorldMap } from "./map/WorldMap";

const BLANK: Draft = { from: { name: "", city: "" }, to: { name: "", city: "" }, words: "" };

/** The desk on one side, the map on the other. */
export function App() {
  const client = useQueryClient();
  const [draft, setDraft] = useState(BLANK);
  const [openId, setOpenId] = useState<string | null>(null);

  const { data: cities = [] } = useQuery(citiesQuery);
  const { data: flight } = useQuery({ ...flightQuery(openId ?? ""), enabled: openId !== null });
  const route = flight ?? routeOf(draft, cities);

  function sent(flight: Flight) {
    client.setQueryData(flightQuery(flight.id).queryKey, flight);
    setOpenId(flight.id);
    // The sender stays the same, more often than not.
    setDraft({ ...BLANK, from: draft.from });
  }

  return (
    <>
      <div className="writing">
        <Desk cities={cities} draft={draft} route={route} onDraft={setDraft} onSent={sent} />
        {flight && <p role="status">{flight.pigeon.name} has your letter.</p>}
      </div>
      <WorldMap cities={cities} route={route} flight={flight} />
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
