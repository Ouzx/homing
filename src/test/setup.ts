import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom draws nothing, so it knows neither sizes nor media queries.
globalThis.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.matchMedia = (query) => ({ matches: query.includes("reduce") }) as MediaQueryList;

afterEach(() => {
  cleanup();
  localStorage.clear();
});
