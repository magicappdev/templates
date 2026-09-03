import { evaluateCondition, validateVariables } from "./index.js";
import { describe, it, expect } from "vitest";

describe("Template Utils", () => {
  it("evaluates conditions correctly", () => {
    expect(evaluateCondition("foo === true", { foo: true })).toBe(true);
    expect(evaluateCondition("!bar", { bar: false })).toBe(true);
  });

  it("validates variables correctly", () => {
    const result = validateVariables({ name: "test" }, [
      { name: "name", type: "string", required: true },
    ]);
    expect(result.valid).toBe(true);
  });
});
