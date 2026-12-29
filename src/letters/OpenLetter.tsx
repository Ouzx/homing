import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { letterQuery } from "../loft/queries";
import type { City, Flight } from "../loft/schemas";
import { Envelope } from "./Envelope";
import { when, whereabouts } from "./whereabouts";
import "./open-letter.css";

type Props = { cities: City[]; flight: Flight; fresh: boolean; onClose: () => void };

/** A letter on the desk: its envelope while the pigeon flies, its words once it has landed. */
export function OpenLetter({ cities, flight, fresh, onClose }: Props) {
  const { data: letter, error } = useQuery(letterQuery(flight));
  const { pigeon } = flight;
  const page = useRef<HTMLElement>(null);

  // It may have been picked at the far end of the list: take the reader to it.
  useEffect(() => page.current?.focus(), []);

  return (
    <article
      ref={page}
      tabIndex={-1}
      className="open-letter"
      aria-label={`Letter to ${flight.to.name}`}
    >
      {letter && (
        <div className="unfolding">
          <blockquote className="sheet">{letter.words}</blockquote>
        </div>
      )}
      {fresh && <Folding />}
      <Envelope flight={flight} opened={letter !== undefined} />
      <div className="slip">
        <h2>{whereabouts(flight, cities)}</h2>
        <p role="status">
          {pigeon.name} {flight.state === "landed" ? "landed" : "lands"} on {when(flight.lands)}.
        </p>
        {flight.state === "roosting" && <p>Sleeps until {when(flight.roosts.until)}.</p>}
        <p className="trait">
          {pigeon.kmh} km/h. {pigeon.trait}.
        </p>
        {error && (
          <p className="trouble" role="alert">
            {error.message}
          </p>
        )}
        <button type="button" onClick={onClose}>
          Write another letter
        </button>
      </div>
    </article>
  );
}

/** The sheet folding in three and slipping into its envelope, once, right after it's sent. */
function Folding() {
  return (
    <div className="folding" aria-hidden="true">
      <span className="middle" />
      <span className="top" />
      <span className="bottom" />
    </div>
  );
}
