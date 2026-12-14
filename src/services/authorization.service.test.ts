import { describe, it, expect } from "vitest";
import { authorizeTag } from "./authorization.service.js";

describe("authorizeTag", () => {
  it("should return Accepted for an authorized RFID tag", () => {
    expect(authorizeTag("RFID-123456")).toBe("Accepted");
  });

  it("should return Invalid for an unknown RFID tag", () => {
    expect(authorizeTag("RFID-999999")).toBe("Invalid");
  });
});
