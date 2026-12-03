// YOUR WORK STARTS HERE.
// Write a unit test for formatItem (src/format.js).
// Requirement: at least two cases, including one edge case
// (e.g., what happens if the item has no name?).
// Follow arrange -> act -> assert:
import { describe, it, expect } from "vitest";
import { formatItem } from "../src/format.js";

describe("formatItem", () => {
  it("labels an in-stock item", () => {
    // arrange: build the input
    const input = {name: "Notebook", inStock: true };
    // act: call formatItem
    const result = formatItem(input)
    // assert: expect(...).toBe(...)
    expect(result).toBe("Notebook (in stock)")
  });
   it("labels an out-of-stock item", () => {
    // arrange: build the input
    const input = {name: "Pen", inStock: false };
    // act: call formatItem
    const result = formatItem(input)
    // assert: expect(...).toBe(...)
    expect(result).toBe('Pen (out of stock)')
  });
  it("throws an error when the item has no name", () => {
    // arrange: build the input
    const invalidItem = { inStock: true };

    expect(() => formatItem(invalidItem)).toThrow(
      "formatItem requires an item with a name"
      );
  });
});
