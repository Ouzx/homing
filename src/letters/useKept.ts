import { useState } from "react";
import { z } from "zod";

const KEY = "homing.letters";
const Ids = z.array(z.string());

/** The ids of the letters sent from this browser, newest first. The loft keeps everything else. */
export function useKept() {
  const [ids, setIds] = useState(read);

  function write(next: string[]) {
    localStorage.setItem(KEY, JSON.stringify(next));
    setIds(next);
  }

  return {
    ids,
    keep: (id: string) => write([id, ...read()]),
    forget: (id: string) => write(read().filter((kept) => kept !== id)),
  };
}

function read(): string[] {
  try {
    return Ids.parse(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
  } catch {
    return []; // someone else's scribbles: start a new list
  }
}
