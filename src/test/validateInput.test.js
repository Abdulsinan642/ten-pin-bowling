import { describe, it, expect } from "vitest";
import { validateBowlingInput } from "../utils/validateInput";

describe("validateBowlingInput", () => {
  it("accepts a valid perfect game", () => {
    expect(validateBowlingInput("XXXXXXXXXXXX")).toBe(true);
  });

  it("rejects spare as first roll", () => {
    expect(validateBowlingInput("/5")).toBeTruthy();
  });

  it("rejects 55 instead of 5/", () => {
    expect(validateBowlingInput("55")).toBeTruthy();
  });

  it("rejects XX/ in 10th frame", () => {
    expect(validateBowlingInput("XXXXXXXXXX/")).toBeTruthy();
  });

  it("allows 4/5 in 10th frame", () => {
    expect(validateBowlingInput("9-9-9-9-9-9-9-9-9-4/5")).toBe(true);
  });
});
