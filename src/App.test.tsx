import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { App } from "./App";
import type { Flight } from "./loft/schemas";
import { nightFlight, testFlight } from "./test/flight";

const cities = [
  { name: "Lisbon", lat: 38.72, lon: -9.14 },
  { name: "Oslo", lat: 59.91, lon: 10.75 },
];

let flights: Flight[];
let asked: string[];

/** A loft of our own: it answers what the real one would, and notes what it was asked. */
beforeEach(() => {
  flights = [];
  asked = [];
  vi.stubGlobal("fetch", async (path: string, init?: RequestInit) => {
    asked.push(`${init?.method ?? "GET"} ${path}`);
    const id = path.split("/").at(-1);
    const flight = flights.find((one) => one.id === id);
    if (path === "/api/cities") return Response.json(cities);
    if (path === "/api/pigeons") return Response.json([testFlight().pigeon]);
    if (init?.method === "POST") {
      flights = [testFlight({ flownKm: 0 })];
      return Response.json(flights[0], { status: 201 });
    }
    if (!flight) return Response.json({ error: "No pigeon carries that." }, { status: 404 });
    if (path.startsWith("/api/flights")) return Response.json(flight);
    const { from, to, left, lands: landed } = flight;
    return Response.json({ id, from, to, words: "The figs are ripe.", left, landed });
  });
});

function open(ids: string[] = []) {
  localStorage.setItem("homing.letters", JSON.stringify(ids));
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <App />
    </QueryClientProvider>,
  );
  return userEvent.setup();
}

test("a letter is written, sent and kept", async () => {
  const user = open();
  await screen.findAllByRole("option", { name: "Oslo" });
  await user.type(screen.getByLabelText("From: name"), "Ines");
  await user.selectOptions(screen.getByLabelText("From: city"), "Lisbon");
  await user.type(screen.getByLabelText("To: name"), "Aksel");
  await user.selectOptions(screen.getByLabelText("To: city"), "Oslo");
  await user.type(screen.getByLabelText("Your words"), "The figs are ripe.");
  await user.click(screen.getByRole("button", { name: "Send by pigeon" }));

  await screen.findByRole("heading", { name: "Stretching its wings in Lisbon" });
  expect(localStorage.getItem("homing.letters")).toBe('["7"]');
});

test("the words stay unasked for while the pigeon flies", async () => {
  flights = [testFlight()];
  const user = open(["7"]);
  await user.click(await screen.findByRole("button", { name: /Aksel/ }));

  await screen.findByRole("heading", { name: "1,369 km to go" });
  expect(asked).not.toContain("GET /api/letters/7");
});

test("a pigeon asleep keeps its letter shut too", async () => {
  flights = [nightFlight];
  const user = open(["7"]);
  await user.click(await screen.findByRole("button", { name: /Aksel/ }));

  await screen.findByRole("heading", { name: /^Asleep .+ km from/ });
  screen.getByText(/^Sleeps until/);
  expect(asked).not.toContain("GET /api/letters/7");
});

test("a landed letter opens", async () => {
  flights = [testFlight({ state: "landed", flownKm: 2738 })];
  const user = open(["7"]);
  await user.click(await screen.findByRole("button", { name: /Aksel/ }));

  await screen.findByText("The figs are ripe.");
});

test("a letter the loft doesn't know can be taken off the list", async () => {
  const user = open(["99"]);
  await screen.findByText("No pigeon carries that.");
  await user.click(screen.getByRole("button", { name: "Take it off the list" }));

  expect(localStorage.getItem("homing.letters")).toBe("[]");
});
