import { expect, it } from "vitest";
import { decodeLeaderboardEntry } from "../src/web/types.ts";

it("leaderboard volume below zero reads as zero", () => {
  expect(decodeLeaderboardEntry({ accountId: "a1", handle: "a", volumePts: -5 })?.volumePts).toBe(0);
});
