import { type GeoPermissibleObjects, geoNaturalEarth1 } from "d3-geo";
import { along, point, type Route } from "./route";

/** How the map is held: turned to a longitude, at a scale, moved by x and y. */
export type View = { turn: number; scale: number; x: number; y: number };

type Size = { width: number; height: number };

const CLOSEST = 3.5; // times the whole world; closer in, the coastlines get blocky
const WORLD: GeoPermissibleObjects = {
  type: "MultiPoint",
  coordinates: [
    [-168, 0],
    [190, 0],
    [0, 76],
    [0, -54], // nobody writes to Antarctica
  ],
};

export const projectionOf = ({ turn, scale, x, y }: View) =>
  geoNaturalEarth1().rotate([turn, 0]).scale(scale).translate([x, y]).precision(0.1);

/** The whole world, or turned and moved so that a route fills the map. */
export function viewOf(route: Route | null, { width, height }: Size): View {
  const world = fitted(0, WORLD, { width, height }, 0);
  if (!route) return world;

  const middle = along(route, 0.5);
  const line: GeoPermissibleObjects = {
    type: "LineString",
    coordinates: [point(route.from), point(route.to)],
  };
  const close = fitted(-middle[0], line, { width, height }, Math.min(width, height) * 0.2);
  const scale = Math.min(world.scale * CLOSEST, Math.max(world.scale, close.scale));
  if (scale === close.scale) return close;

  // Too near or too far: keep the scale in bounds, and the route in the middle.
  const [x, y] = projectionOf({ ...close, scale, x: 0, y: 0 })(middle) ?? [0, 0];
  return { turn: close.turn, scale, x: width / 2 - x, y: height / 2 - y };
}

function fitted(turn: number, shape: GeoPermissibleObjects, { width, height }: Size, edge: number) {
  const box: [[number, number], [number, number]] = [
    [edge, edge],
    [width - edge, height - edge],
  ];
  const projection = geoNaturalEarth1().rotate([turn, 0]).fitExtent(box, shape);
  const [x, y] = projection.translate();
  return { turn, scale: projection.scale(), x, y };
}

/** A view between two others. It turns the short way round, over the date line if need be. */
export function mixViews(a: View, b: View, part: number): View {
  const turn = ((b.turn - a.turn + 540) % 360) - 180;
  const mix = (from: number, to: number) => from + (to - from) * part;
  return {
    turn: a.turn + turn * part,
    scale: mix(a.scale, b.scale),
    x: mix(a.x, b.x),
    y: mix(a.y, b.y),
  };
}
