import type { Flight } from "../loft/schemas";
import { Sleeper } from "./Sleeper";
import { Snore } from "./Snore";
import "./pigeon.css";

type XY = [number, number];
type Props = { at: XY; ahead: XY; behind: XY; state: Flight["state"] };

const STEEPEST = 32; // degrees; past that it looks like a falling pigeon

/** The pigeon, over its shadow. In the air it flaps, at night it sleeps, and it lands standing. */
export function Pigeon({ at, ahead, behind, state }: Props) {
  const right = ahead[0] - behind[0];
  const down = ahead[1] - behind[1];
  const side = right < 0 ? -1 : 1;
  const climb = (Math.atan2(down, Math.abs(right)) * 180) / Math.PI;
  const tilt = state === "flying" ? Math.max(-STEEPEST, Math.min(STEEPEST, climb)) : 0;

  return (
    <g transform={`translate(${at[0]} ${at[1]})`}>
      <g transform={`scale(${side} 1)`}>
        <g className="pigeon" data-state={state}>
          <ellipse className="shadow" rx="20" ry="4" />
          <g className="lift">
            <g className="bob">{state === "roosting" ? <Sleeper /> : <Awake tilt={tilt} />}</g>
          </g>
        </g>
      </g>
      {state === "roosting" && <Snore />}
    </g>
  );
}

/** Every part of it at once; the stylesheet shows the ones for the air, or for the ground. */
function Awake({ tilt }: { tilt: number }) {
  return (
    <g transform={`rotate(${tilt})`}>
      <Wing className="wing far" />
      <path className="legs" d="M2 16V31M2 31h6M2 31h-4M10 15V31M10 31h6M10 31h-4" />
      <path
        className="body"
        d="M46-20C42-29 28-30 23-19C18-11-6-10-30 0L-60 5L-57 15L-31 13C-14 23 16 24 29 9C37 1 38-7 47-13Z"
      />
      <path className="neck" d="M23-19C29-13 38-11 44-13C38-7 37 1 29 9C24 2 20-8 23-19Z" />
      <path className="tail" d="M-60 5L-57 15L-50 14.5L-53 4Z" />
      <path className="beak" d="M46-19L56-14L46-12Z" />
      <circle className="eye" cx="39" cy="-19" r="2.2" />
      <path
        className="folded"
        d="M20-6C8-13-14-9-46 8C-20 14 10 13 20-6ZM-4-6C-8 1-8 6-4 11M-13-4C-17 2-17 7-13 11"
      />
      <g className="post">
        <path d="M-1 14h22v14h-22Z" />
        <path className="flap" d="M-1 14l11 8l11-8" />
      </g>
      <Wing className="wing near" />
    </g>
  );
}

/** Spread, with the two dark bars every city pigeon has. */
function Wing({ className }: { className: string }) {
  return (
    <g className={className}>
      <path d="M20-4C18-28 0-52-30-62C-26-55-27-52-34-54C-29-47-31-44-38-44C-31-38-32-34-39-32C-30-28-24-14-14-2Z" />
      <path className="bars" d="M-20-42C-14-32-9-20-6-6M-9-46C-2-36 3-22 5-8" />
    </g>
  );
}
