import { describe, it, expect } from "vitest";
import { calculateRunningTotals } from "../utils/runningTotals";

describe("calculateRunningTotals", () => {
  it("calculates running totals", () => {
    expect(calculateRunningTotals("X7/9-")).toEqual([20, 39, 48]);
  });
});
