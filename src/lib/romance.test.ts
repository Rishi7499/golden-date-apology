import { describe, expect, it } from "vitest";
import { angerMood, forgivenessScale, safeDodge } from "./romance";

describe("anger meter", () => {
  it("shows the smiling mood from 0 through 30", () => { expect(angerMood(0).face).toBe("🥰"); expect(angerMood(30).face).toBe("🥰"); });
  it("shows the pouting mood from 31 through 70", () => { expect(angerMood(31).face).toBe("🥺"); expect(angerMood(70).face).toBe("🥺"); });
  it("shows the angry mood from 71 through 100", () => { expect(angerMood(71).face).toBe("😤"); expect(angerMood(100).face).toBe("😤"); });
});
describe("safe playful controls", () => {
  it("keeps the runaway button inside a mobile container", () => { const position = safeDodge(300, 140, 240, 44, 1, 1); expect(position).toEqual({x:60, y:96}); expect(safeDodge(200, 40, 240, 44, .5, .5)).toEqual({x:0, y:0}); });
  it("grows the forgiveness button slightly with each dodge but caps its growth", () => { expect(forgivenessScale(0)).toBe(1); expect(forgivenessScale(1)).toBe(1.035); expect(forgivenessScale(100)).toBe(1.28); });
});