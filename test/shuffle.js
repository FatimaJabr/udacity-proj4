import { expect } from "chai";
import { shuffle } from "../src/shuffle.js";

describe("Shuffle Function", () => {
  it("should return array with same elements but different order", () => {
    const arr = [1, 2, 3, 4];
    const result = shuffle(arr);

    expect(result).to.have.lengthOf(arr.length);

    expect(result).to.have.members(arr);

    expect(result).to.not.deep.equal(arr);
  });
});