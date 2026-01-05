import { describe, it, expect } from "vitest";
import { parseFrames } from "../utils/parseFrames";

describe("parseFrames", () => {
  it("parses frames correctly", () => {
    expect(parseFrames("X7/9-")).toEqual([["X"], ["7", "/"], ["9", "-"]]);
  });
});
