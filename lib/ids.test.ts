import { describe, expect, it } from "vitest";
import { createPresenceId, createUniqueCode, createUserId } from "@/lib/ids";

describe("domain identifiers", () => {
  it("uses stable prefixes and expected lengths", () => {
    expect(createUniqueCode()).toMatch(/^USR-[A-Za-z0-9_-]{8}$/);
    expect(createUserId()).toMatch(/^user_[A-Za-z0-9_-]{10}$/);
    expect(createPresenceId()).toMatch(/^presence_[A-Za-z0-9_-]{10}$/);
  });
});
