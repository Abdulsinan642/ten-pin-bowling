import { describe, it, expect } from "vitest";
import { calculateScore } from "../utils/bowlingScore";

describe("calculateScore", () => {
  it("scores a perfect game", () => {
    expect(calculateScore("XXXXXXXXXXXX")).toBe(300);
  });

  it("scores all misses", () => {
    expect(calculateScore("--------------------")).toBe(0);
  });

  it("scores all spares", () => {
    expect(calculateScore("5/5/5/5/5/5/5/5/5/5/5")).toBe(150);
  });

  it("scores a mixed game", () => {
    expect(calculateScore("X7/9-X-88/-6XXX81")).toBe(167);
  });
});
