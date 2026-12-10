import { z } from "zod";

const Refusal = z.object({ error: z.string() });

/** The loft said no, in a sentence fit to show. Status 0: it said nothing at all. */
export class LoftError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** Asks the loft, and checks that what comes back has the shape we expect. */
export async function ask<T>(path: string, shape: z.ZodType<T>, init?: RequestInit): Promise<T> {
  const answer = await fetch(`/api${path}`, init).catch(() => null);
  const body: unknown = await answer?.json().catch(() => null);
  if (!answer?.ok) {
    const refusal = Refusal.safeParse(body);
    if (answer && refusal.success) throw new LoftError(answer.status, refusal.data.error);
    // Vite's proxy answers an empty 500 when nothing listens behind it.
    throw new LoftError(0, "Nobody answers at the loft. Is it running?");
  }
  return shape.parse(body);
}
