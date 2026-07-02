import "server-only";

import { google, type sheets_v4 } from "googleapis";
import { z } from "zod";
import {
  mapPresenceRow,
  mapRegisteredUserRow,
  mergePresenceData,
} from "@/lib/presence";
import type {
  PresenceListItem,
  PresenceRecord,
  RegisteredUser,
} from "@/types/domain";

const envSchema = z.object({
  GOOGLE_SHEET_ID: z.string().min(1),
  GOOGLE_CLIENT_EMAIL: z.string().email(),
  GOOGLE_PRIVATE_KEY: z.string().min(1),
});

let sheetsClient: sheets_v4.Sheets | undefined;

function getConfig() {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    throw new Error("Google Sheets is not configured.");
  }

  return {
    sheetId: parsed.data.GOOGLE_SHEET_ID,
    clientEmail: parsed.data.GOOGLE_CLIENT_EMAIL,
    privateKey: parsed.data.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  };
}

function getSheetsClient() {
  if (sheetsClient) {
    return sheetsClient;
  }

  const config = getConfig();
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: config.clientEmail,
      private_key: config.privateKey,
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  sheetsClient = google.sheets({ version: "v4", auth });
  return sheetsClient;
}

async function readRows(range: string): Promise<string[][]> {
  const { sheetId } = getConfig();
  const response = await getSheetsClient().spreadsheets.values.get({
    spreadsheetId: sheetId,
    range,
  });

  return (response.data.values as string[][] | undefined)?.slice(1) ?? [];
}

async function appendRow(range: string, values: string[]) {
  const { sheetId } = getConfig();
  await getSheetsClient().spreadsheets.values.append({
    spreadsheetId: sheetId,
    range,
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: { values: [values] },
  });
}

export async function getRegisteredUsers(): Promise<RegisteredUser[]> {
  const rows = await readRows("RegisteredUsers!A:E");
  return rows
    .map(mapRegisteredUserRow)
    .filter((user): user is RegisteredUser => user !== null);
}

export async function getPresenceRecords(): Promise<PresenceRecord[]> {
  const rows = await readRows("Presences!A:F");
  return rows
    .map(mapPresenceRow)
    .filter((record): record is PresenceRecord => record !== null);
}

export async function appendRegisteredUser(user: RegisteredUser) {
  await appendRow("RegisteredUsers!A:E", [
    user.id,
    user.name,
    user.uniqueCode,
    user.qrPayload,
    user.registeredAt,
  ]);
}

export async function appendPresenceRecord(record: PresenceRecord) {
  await appendRow("Presences!A:F", [
    record.id,
    record.userId,
    record.name,
    record.uniqueCode,
    record.status,
    record.scannedAt,
  ]);
}

export async function getPresenceList(): Promise<PresenceListItem[]> {
  const [users, records] = await Promise.all([
    getRegisteredUsers(),
    getPresenceRecords(),
  ]);
  return mergePresenceData(users, records);
}
