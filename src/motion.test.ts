import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "vitest";

const ALLOWED = "@media (prefers-reduced-motion: no-preference) {";

/** The stylesheet without the blocks that only count for people who are fine with motion. */
function stillPart(css: string): string {
  const start = css.indexOf(ALLOWED);
  if (start < 0) return css;
  let end = start + ALLOWED.length;
  for (let depth = 1; depth > 0; end++) {
    if (css[end] === "{") depth++;
    if (css[end] === "}") depth--;
  }
  return css.slice(0, start) + stillPart(css.slice(end));
}

const sheets = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((file) =>
  file.endsWith(".css"),
);

test.each(sheets)("%s holds still when less motion is asked for", (file) => {
  const moving = stillPart(readFileSync(`src/${file}`, "utf8")).match(
    /^\s*(animation|transition)\b.*/gm,
  );
  expect(moving ?? []).toEqual([]);
});
