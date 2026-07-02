import { describe, expect, it } from "vitest";
import { presenceScanSchema, registerUserSchema } from "@/lib/validation";

describe("registration validation", () => {
  it("trims a valid participant name", () => {
    expect(registerUserSchema.parse({ name: "  Jane Doe  " })).toEqual({ name: "Jane Doe" });
  });

  it("rejects short and oversized names", () => {
    expect(registerUserSchema.safeParse({ name: "A" }).success).toBe(false);
    expect(registerUserSchema.safeParse({ name: "A".repeat(81) }).success).toBe(false);
  });
});

describe("presence scan validation", () => {
  it("accepts only the expected QR payload", () => {
    expect(presenceScanSchema.safeParse({ uniqueCode: "USR-a8f7c2d9" }).success).toBe(true);
    expect(presenceScanSchema.safeParse({ uniqueCode: "random" }).success).toBe(false);
  });
});
