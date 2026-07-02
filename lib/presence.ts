import type {
  PresenceListItem,
  PresenceRecord,
  RegisteredUser,
} from "@/types/domain";

export function mapRegisteredUserRow(row: string[]): RegisteredUser | null {
  const [id, name, uniqueCode, qrPayload, registeredAt] = row;

  if (!id || !name || !uniqueCode || !qrPayload || !registeredAt) {
    return null;
  }

  return { id, name, uniqueCode, qrPayload, registeredAt };
}

export function mapPresenceRow(row: string[]): PresenceRecord | null {
  const [id, userId, name, uniqueCode, status, scannedAt] = row;

  if (
    !id ||
    !userId ||
    !name ||
    !uniqueCode ||
    status !== "present" ||
    !scannedAt
  ) {
    return null;
  }

  return { id, userId, name, uniqueCode, status, scannedAt };
}

export function mergePresenceData(
  users: RegisteredUser[],
  records: PresenceRecord[],
): PresenceListItem[] {
  const byCode = new Map(records.map((record) => [record.uniqueCode, record]));

  return users.map((user) => {
    const record = byCode.get(user.uniqueCode);

    return {
      ...user,
      presenceStatus: record ? "present" : "not_present",
      scannedAt: record?.scannedAt ?? null,
    };
  });
}
