import { geoDistance, geoInterpolate } from "d3-geo";
import type { Spot } from "../loft/schemas";

export type Place = Spot & { city: string };
export type Route = { from: Place; to: Place };

const EARTH_KM = 6371;

export const km = (distance: number) => `${Math.round(distance).toLocaleString("en")} km`;

/** d3 wants longitude first. Everybody else says latitude first. */
export const point = ({ lat, lon }: Spot): [number, number] => [lon, lat];

export const kmBetween = (a: Spot, b: Spot) => geoDistance(point(a), point(b)) * EARTH_KM;

/** The spot a part of the way along, 0 to 1, on the great circle: the way a pigeon goes. */
export const along = ({ from, to }: Route, part: number) =>
  geoInterpolate(point(from), point(to))(Math.min(1, Math.max(0, part)));
