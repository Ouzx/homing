import type { Flight } from "../loft/schemas";
import "./envelope.css";

type Props = { flight: Flight; opened?: boolean };

/** The front of an envelope: who it's from, who it's to, a stamp, and where it was posted. */
export function Envelope({ flight: { from, to, left }, opened = false }: Props) {
  const day = new Date(left).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return (
    <div className="envelope" data-opened={opened}>
      <p className="sender">
        {from.name}, {from.city}
      </p>
      <address>
        <b>{to.name}</b>
        <span>{to.city}</span>
      </address>
      <img className="stamp" src="/stamp.svg" alt="" />
      <p className="postmark">
        {from.city}
        <time dateTime={left}>{day}</time>
      </p>
    </div>
  );
}
