import { geoGraticule10, geoPath } from "d3-geo";
import { useId, useMemo } from "react";
import { feature, mesh } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import atlas from "world-atlas/countries-110m.json";
import type { City } from "../loft/schemas";
import { type Place, point, type Route } from "./route";
import { useSize } from "./useSize";
import { useTween } from "./useTween";
import { mixViews, projectionOf, viewOf } from "./view";
import "./map.css";

type World = Topology<{ countries: GeometryCollection; land: GeometryCollection }>;
const world = atlas as unknown as World;
const land = feature(world, world.objects.land);
const borders = mesh(world, world.objects.countries, (a, b) => a !== b);
const grid = geoGraticule10();

const slowly = (part: number) => 1 - (1 - part) ** 3;

type Props = { cities: City[]; route: Route | null };

/** The world, and a route on it. */
export function WorldMap({ cities, route }: Props) {
  const [ref, size] = useSize<SVGSVGElement>();
  const view = useTween(viewOf(route, size), mixViews, 1_200, slowly);
  const title = useId();

  const projection = projectionOf(view);
  const path = geoPath(projection);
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

  return (
    <svg ref={ref} className="map" role="img" aria-labelledby={title}>
      <title id={title}>
        {route ? `Map: ${route.from.city} to ${route.to.city}` : "Map of the world"}
      </title>
      {ground}
      {cities.map((city) => (
        <circle key={city.name} className="town" r="2" {...spotOf(projection(point(city)))} />
      ))}
      {route && (
        <>
          <path
            className="ahead"
            d={
              path({ type: "LineString", coordinates: [point(route.from), point(route.to)] }) ?? ""
            }
          />
          <Stop place={route.from} at={projection(point(route.from))} other={route.to} />
          <Stop place={route.to} at={projection(point(route.to))} other={route.from} />
        </>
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
