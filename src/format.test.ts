import { describe, expect, it } from "vitest";
import { formatMinutes } from "./format";

describe("formatMinutes", () => {
  it("keeps short totals in minutes", () => {
    expect(formatMinutes(0)).toBe("0 min");
    expect(formatMinutes(25)).toBe("25 min");
    expect(formatMinutes(59)).toBe("59 min");
  });

  it("uses hours once a total reaches an hour", () => {
    expect(formatMinutes(60)).toBe("1 h");
    expect(formatMinutes(90)).toBe("1 h 30 min");
    expect(formatMinutes(145)).toBe("2 h 25 min");
  });
});
