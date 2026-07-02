import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  registerUser: vi.fn(),
  recordPresence: vi.fn(),
  getPresenceList: vi.fn(),
}));

vi.mock("@/lib/attendance-service", () => ({
  registerUser: mocks.registerUser,
  recordPresence: mocks.recordPresence,
}));
vi.mock("@/lib/google-sheets", () => ({
  getPresenceList: mocks.getPresenceList,
}));

import { POST as register } from "@/app/api/register/route";
import { GET as getPresence, POST as postPresence } from "@/app/api/presence/route";

const user = {
  id: "user_1",
  name: "Jane Doe",
  uniqueCode: "USR-a8f7c2d9",
  qrPayload: "USR-a8f7c2d9",
  registeredAt: "2026-07-02T03:00:00.000Z",
};

function jsonRequest(path: string, body: unknown) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

beforeEach(() => vi.clearAllMocks());

describe("POST /api/register", () => {
  it("returns a registered user", async () => {
    mocks.registerUser.mockResolvedValue(user);
    const response = await register(jsonRequest("/api/register", { name: " Jane Doe " }));
    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ success: true, data: user });
    expect(mocks.registerUser).toHaveBeenCalledWith("Jane Doe");
  });

  it("rejects invalid input and hides upstream failures", async () => {
    expect((await register(jsonRequest("/api/register", { name: "A" }))).status).toBe(400);
    mocks.registerUser.mockRejectedValue(new Error("private credentials"));
    const response = await register(jsonRequest("/api/register", { name: "Jane Doe" }));
    expect(response.status).toBe(502);
    expect(JSON.stringify(await response.json())).not.toContain("private credentials");
  });
});

describe("POST /api/presence", () => {
  it("maps invalid QR results to a public response", async () => {
    mocks.recordPresence.mockResolvedValue({ status: "invalid" });
    const response = await postPresence(
      jsonRequest("/api/presence", { uniqueCode: "USR-a8f7c2d9" }),
    );
    expect(response.status).toBe(404);
    expect(await response.json()).toMatchObject({
      success: false,
      code: "INVALID_QR",
    });
  });

  it("records valid presence", async () => {
    mocks.recordPresence.mockResolvedValue({
      status: "success",
      record: { ...user, userId: user.id, status: "present", scannedAt: user.registeredAt },
    });
    const response = await postPresence(
      jsonRequest("/api/presence", { uniqueCode: "USR-a8f7c2d9" }),
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ success: true });
  });
});

describe("GET /api/presence", () => {
  it("returns merged attendance and handles Sheets failures", async () => {
    mocks.getPresenceList.mockResolvedValue([{ ...user, presenceStatus: "not_present", scannedAt: null }]);
    expect(await (await getPresence()).json()).toMatchObject({ success: true });

    mocks.getPresenceList.mockRejectedValue(new Error("unavailable"));
    expect((await getPresence()).status).toBe(502);
  });
});
