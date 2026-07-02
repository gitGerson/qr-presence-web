import { describe, expect, it } from "vitest";
import { mapPresenceRow, mapRegisteredUserRow, mergePresenceData } from "@/lib/presence";
import type { PresenceRecord, RegisteredUser } from "@/types/domain";

const user: RegisteredUser = {
  id: "user_1", name: "Jane Doe", uniqueCode: "USR-a8f7c2d9",
  qrPayload: "USR-a8f7c2d9", registeredAt: "2026-07-02T03:00:00.000Z",
};
const record: PresenceRecord = {
  id: "presence_1", userId: "user_1", name: "Jane Doe",
  uniqueCode: "USR-a8f7c2d9", status: "present", scannedAt: "2026-07-02T03:15:00.000Z",
};

describe("Google Sheets row mapping", () => {
  it("maps complete rows and ignores malformed rows", () => {
    expect(mapRegisteredUserRow(Object.values(user))).toEqual(user);
    expect(mapRegisteredUserRow(["incomplete"])).toBeNull();
    expect(mapPresenceRow(Object.values(record))).toEqual(record);
    expect(mapPresenceRow(["incomplete"])).toBeNull();
  });
});

describe("presence merge", () => {
  it("derives present and not-present statuses", () => {
    expect(mergePresenceData([user], [record])[0]).toMatchObject({
      presenceStatus: "present", scannedAt: record.scannedAt,
    });
    expect(mergePresenceData([user], [])[0]).toMatchObject({
      presenceStatus: "not_present", scannedAt: null,
    });
  });
});
