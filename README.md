# QR Presence

A portfolio attendance app built with Next.js, TypeScript, QR scanning, and Google Sheets. Participants register for a reusable QR code; operators scan it to record attendance.

## Requirements

- Node.js 20 or newer
- Google Sheets API service account
- A spreadsheet shared with the service account as Editor

Create two sheets with exact headers:

- `RegisteredUsers`: `id`, `name`, `uniqueCode`, `qrPayload`, `registeredAt`
- `Presences`: `id`, `userId`, `name`, `uniqueCode`, `status`, `scannedAt`

## Local Setup

```bash
npm install
copy .env.example .env.local
npm run dev
```

Set `GOOGLE_SHEET_ID`, `GOOGLE_CLIENT_EMAIL`, and `GOOGLE_PRIVATE_KEY` in `.env.local`. Store private-key line breaks as `\n`. Never use a `NEXT_PUBLIC_` prefix.

Open `http://localhost:3000`. Camera access requires localhost or HTTPS.

## Quality Checks

```bash
npm run test
npm run lint
npm run build
```

For Vercel, add the same environment variables in Project Settings and verify camera permission and real Sheets writes on the HTTPS deployment.

## MVP Constraints

This is an unauthenticated portfolio demo. Each deliberate scan appends a presence row, including repeated scans from the same participant. Use authentication, attendance sessions, and a transactional database for production.
