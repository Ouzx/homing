import { geoGraticule10, geoPath } from "d3-geo";
import { useId, useMemo } from "react";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import atlas from "world-atlas/countries-110m.json";
import type { City, Flight } from "../loft/schemas";
import { Pigeon } from "./Pigeon";
import { along, type Place, point, type Route } from "./route";
import { useSize } from "./useSize";
import { useTween } from "./useTween";
import { mixViews, projectionOf, viewOf } from "./view";
import "./map.css";

type World = Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
const world = atlas as unknown as World;
const land = feature(world, world.objects.land);
const borders = mesh(world, world.objects.countries, (a, b) => a !== b);
const grid = geoGraticule10();

const LOOK_MS = 2_000; // as often as we look, so the glide ends as the next answer comes
const mixKm = (from: number, to: number, part: number) => from + (to - from) * part;
const slowly = (part: number) => 1 - (1 - part) ** 3;

type Props = { cities: City[]; route: Route | null; flight: Flight | undefined };

/** The world, a route on it, and the pigeon where the loft last saw it. */
export function WorldMap({ cities, route, flight }: Props) {
  const [ref, size] = useSize<SVGSVGElement>();
  const view = useTween(viewOf(route, size), mixViews, 1_200, slowly);
  const flown = useTween(flight?.flownKm ?? 0, mixKm, LOOK_MS);
  const title = useId();

  const projection = projectionOf(view);
  const path = geoPath(projection);
  // Only the view moves the land, so a gliding pigeon doesn't redraw it.
  const ground = useMemo(() => {
    const draw = geoPath(projectionOf(view));
    return (
      <>
        <path className="grid" d={draw(grid) ?? ""} />
        <path className="land" d={draw(land) ?? ""} />
        <path className="borders" d={draw(borders) ?? ""} />
      </>
    );
  }, [view]);

  const part = flight ? Math.min(1, flown / flight.km) : 0;
  const here = route && along(route, part);

  return (
    <svg ref={ref} className="map" role="img" aria-labelledby={title}>
      <title id={title}>
        {route ? `Map: ${route.from.city} to ${route.to.city}` : "Map of the world"}
      </title>
      {ground}
      {cities.map((city) => (
        <circle key={city.name} className="town" r="2" {...spotOf(projection(point(city)))} />
      ))}
      {route && here && (
        <>
          <path
            className="ahead"
            d={path({ type: "LineString", coordinates: [here, point(route.to)] }) ?? ""}
          />
          {flight && (
            <path
              className="flown"
              d={path({ type: "LineString", coordinates: [point(route.from), here] }) ?? ""}
            />
          )}
          <Stop place={route.from} at={projection(point(route.from))} other={route.to} />
          <Stop place={route.to} at={projection(point(route.to))} other={route.from} />
        </>
      )}
      {flight && route && (
        <Pigeon
          at={projection(along(route, part)) ?? [0, 0]}
          ahead={projection(along(route, part + 0.02)) ?? [0, 0]}
          behind={projection(along(route, part - 0.02)) ?? [0, 0]}
          state={flight.state}
        />
      )}
    </svg>
  );
}

const spotOf = (at: [number, number] | null) => ({ cx: at?.[0] ?? -9, cy: at?.[1] ?? -9 });

/** One end of the route, its name on the side where the line isn't. */
function Stop({ place, other, at }: { place: Place; other: Place; at: [number, number] | null }) {
  if (!at) return null;
  const below = place.lat < other.lat;
  return (
    <g className="stop" transform={`translate(${at[0]} ${at[1]})`}>
      <circle r="5" />
      <text y={below ? 24 : -14}>{place.city}</text>
    </g>
  );
}
