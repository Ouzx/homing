import "./sleeper.css";

/** A pigeon tucked in: sat down, eyes shut, its head drawn into its shoulders. */
export function Sleeper() {
  return (
    <g className="sleeper">
      <path className="tail" d="M-44 21L-60 27L-55 34L-34 30Z" />
      <path
        className="body"
        d="M-46 24C-34 2-8-12 10-9C14-19 32-19 35-7C40 8 34 24 20 30C2 35-28 34-46 24Z"
      />
      <path className="neck" d="M10-9C18-4 28-3 35-6C39 5 37 15 31 22C20 20 8 8 10-9Z" />
      <path className="beak" d="M34-8L43-3L34-1Z" />
      <path className="lid" d="M22-9C24-6 28-6 30-9" />
      <path
        className="folded"
        d="M12 2C-4-4-26 6-50 25C-26 31 2 30 12 2ZM-10 7C-13 14-13 20-9 26"
      />
      <path className="post" d="M8 26h20v8h-20Z" />
    </g>
  );
}
