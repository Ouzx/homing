import type { UseQueryResult } from "@tanstack/react-query";
import { useId } from "react";
import type { City, Flight } from "../loft/schemas";
import { whereabouts } from "./whereabouts";
import "./letters.css";

export type KeptLetter = Pick<UseQueryResult<Flight>, "data" | "error"> & { id: string };

type Props = {
  cities: City[];
  letters: KeptLetter[];
  openId: string | null;
  onOpen: (id: string) => void;
  onForget: (id: string) => void;
};

/** Every letter sent from this browser, newest first. */
export function Letters({ cities, letters, openId, onOpen, onForget }: Props) {
  const title = useId();
  return (
    <section className="letters" aria-labelledby={title}>
      <h2 id={title}>Your letters</h2>
      {letters.length === 0 && <p>None yet. Send one, and you can follow its pigeon from here.</p>}
      <ul>
        {letters.map(({ id, data, error }) => (
          <li key={id}>
            {data ? (
              <button
                type="button"
                className="letter"
                data-state={data.state}
                aria-current={id === openId}
                onClick={() => onOpen(id)}
              >
                <b>{data.to.name}</b>
                <span>{data.to.city}</span>
                <span>{whereabouts(data, cities)}</span>
              </button>
            ) : (
              <div className="letter">
                <span>{error ? error.message : "Asking the loft…"}</span>
                {error && (
                  <button type="button" onClick={() => onForget(id)}>
                    Take it off the list
                  </button>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
