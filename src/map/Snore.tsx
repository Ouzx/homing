import "./snore.css";

/** Three z's going up, so that nobody takes a sleeping pigeon for a lost one. */
export function Snore() {
  return (
    <g className="snore">
      <text y="-42">z</text>
      <text x="9" y="-56">
        z
      </text>
      <text x="21" y="-73">
        z
      </text>
    </g>
  );
}
