import { describe, it, expect, vi, afterEach } from "vitest";
import { handleHeartbeat } from "./heartbeat.handler.js";

describe("Heartbeat Handler", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should return the current time in ISO 8601 format", () => {
    const fixedDate = new Date("2026-12-11T15:00:00.000Z");

    vi.setSystemTime(fixedDate);

    const ocppCall = {
      messageType: 2,
      messageId: "msg-002",
      action: "Heartbeat",
      payload: {},
    } as const;

    const result = handleHeartbeat(ocppCall.action);

    expect(result).toEqual({
      currentTime: "2026-12-11T15:00:00.000Z",
    });
  });

  it("should return a UTC timestamp", () => {
    const ocppCall = {
      messageType: 2,
      messageId: "msg-003",
      action: "Heartbeat",
      payload: {},
    } as const;

    const result = handleHeartbeat(ocppCall.action);

    expect(result.currentTime).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/,
    );
  });

  it("should throw an error for an invalid action", () => {
    const ocppCall = {
      messageType: 2,
      messageId: "msg-004",
      action: "BootNotification",
      payload: {},
    } as const;

    expect(() => handleHeartbeat(ocppCall.action)).toThrow(
      "Invalid action for Heartbeat handler",
    );
  });
});
