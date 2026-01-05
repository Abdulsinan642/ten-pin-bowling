import { describe, it, expect } from "vitest";
import { isGameComplete } from "../utils/isGameComplete";

describe("isGameComplete", () => {
  it("detects completed perfect game", () => {
    expect(isGameComplete("XXXXXXXXXXXX")).toBe(true);
  });

  it("detects incomplete game", () => {
    expect(isGameComplete("X9-")).toBe(false);
  });
});
