import { useMutation, useQuery } from "@tanstack/react-query";
import { type SubmitEvent, useId } from "react";
import { pigeonsQuery, sendLetter } from "../loft/queries";
import type { City, Draft, Flight } from "../loft/schemas";
import { kmBetween, type Route } from "../map/route";
import { flyingTime } from "./flyingTime";
import "./desk.css";

const LONGEST = 1000; // the most words a pigeon carries, in characters

type Props = {
  cities: City[];
  draft: Draft;
  route: Route | null;
  onDraft: (draft: Draft) => void;
  onSent: (flight: Flight) => void;
};

/** The writing desk: who from, who to, the words, and a pigeon to take them. */
export function Desk({ cities, draft, route, onDraft, onSent }: Props) {
  const title = useId();
  const words = useId();
  const { data: pigeons = [] } = useQuery(pigeonsQuery);
  const sending = useMutation({ ...sendLetter, onSuccess: onSent });
  const room = LONGEST - draft.words.length;

  function send(event: SubmitEvent) {
    event.preventDefault();
    if (!sending.isPending) sending.mutate(draft);
  }

  return (
    <form className="desk" aria-labelledby={title} onSubmit={send}>
      <h2 id={title}>Write a letter</h2>
      <End
        label="From"
        end={draft.from}
        taken={draft.to.city}
        cities={cities}
        onEnd={(from) => onDraft({ ...draft, from })}
      />
      <End
        label="To"
        end={draft.to}
        taken={draft.from.city}
        cities={cities}
        onEnd={(to) => onDraft({ ...draft, to })}
      />
      <label htmlFor={words}>Your words</label>
      <textarea
        id={words}
        required
        rows={6}
        maxLength={LONGEST}
        value={draft.words}
        onChange={(event) => onDraft({ ...draft, words: event.target.value })}
      />
      {room <= 100 && <p className="room">Room for {room} more characters</p>}
      <p className="estimate">
        {route ? flyingTime(kmBetween(route.from, route.to), pigeons) : "Pick two cities."}
      </p>
      {sending.error && (
        <p className="trouble" role="alert">
          {sending.error.message}
        </p>
      )}
      <button type="submit" className="send" disabled={sending.isPending}>
        {sending.isPending ? "Waking a pigeon…" : "Send by pigeon"}
      </button>
    </form>
  );
}

type EndProps = {
  label: "From" | "To";
  end: Draft["from"];
  taken: string;
  cities: City[];
  onEnd: (end: Draft["from"]) => void;
};

/** A name and a city. The other end's city can't be picked: no pigeon flies to where it is. */
function End({ label, end, taken, cities, onEnd }: EndProps) {
  return (
    <fieldset>
      <legend>{label}</legend>
      <input
        aria-label={`${label}: name`}
        placeholder="Name"
        required
        maxLength={60}
        autoComplete="off"
        value={end.name}
        onChange={(event) => onEnd({ ...end, name: event.target.value })}
      />
      <select
        aria-label={`${label}: city`}
        required
        value={end.city}
        onChange={(event) => onEnd({ ...end, city: event.target.value })}
      >
        <option value="">City</option>
        {cities.map(({ name }) => (
          <option key={name} disabled={name === taken}>
            {name}
          </option>
        ))}
      </select>
    </fieldset>
  );
}
