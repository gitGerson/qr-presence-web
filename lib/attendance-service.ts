import "server-only";

import {
  appendPresenceRecord,
  appendRegisteredUser,
  getRegisteredUsers,
} from "@/lib/google-sheets";
import { createPresenceId, createUniqueCode, createUserId } from "@/lib/ids";
import type {
  RecordPresenceResult,
  RegisteredUser,
} from "@/types/domain";

export async function registerUser(name: string): Promise<RegisteredUser> {
  const uniqueCode = createUniqueCode();
  const user: RegisteredUser = {
    id: createUserId(),
    name,
    uniqueCode,
    qrPayload: uniqueCode,
    registeredAt: new Date().toISOString(),
  };

  await appendRegisteredUser(user);
  return user;
}

export async function recordPresence(
  uniqueCode: string,
): Promise<RecordPresenceResult> {
  const users = await getRegisteredUsers();
  const user = users.find((candidate) => candidate.uniqueCode === uniqueCode);

  if (!user) {
    return { status: "invalid" };
  }

  const record = {
    id: createPresenceId(),
    userId: user.id,
    name: user.name,
    uniqueCode: user.uniqueCode,
    status: "present" as const,
    scannedAt: new Date().toISOString(),
  };

  await appendPresenceRecord(record);
  return { status: "success", record };
}
