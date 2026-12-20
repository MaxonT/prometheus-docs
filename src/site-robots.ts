import type { Metadata } from "next";

export function getSiteRobots(context: string | undefined): Metadata["robots"] {
  return context && context !== "production"
    ? { index: false, follow: false }
    : undefined;
}
