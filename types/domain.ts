export type PresenceStatus = "present" | "not_present";

export interface RegisteredUser {
  id: string;
  name: string;
  uniqueCode: string;
  qrPayload: string;
  registeredAt: string;
}

export interface PresenceRecord {
  id: string;
  userId: string;
  name: string;
  uniqueCode: string;
  status: "present";
  scannedAt: string;
}

export interface PresenceListItem extends RegisteredUser {
  presenceStatus: PresenceStatus;
  scannedAt: string | null;
}

export type ApiResponse<T> =
  | { success: true; data: T; message?: string }
  | { success: false; error: string; code: string };

export type RecordPresenceResult =
  | { status: "success"; record: PresenceRecord }
  | { status: "invalid" };
