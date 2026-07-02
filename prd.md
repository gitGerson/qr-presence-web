# PRD — Simple SPA QR Code Presence Web with Google Sheets Integration

## 1. Project Overview

This project is a simple **Next.js SPA QR Code Presence Web** for portfolio/demo purposes.

> **Current implementation override:** Repeated attendance is allowed. Every deliberate scan appends a new `Presences` row. The scanner stops after one result, shows feedback, and requires the operator to start it again. This overrides later duplicate-prevention requirements in this document.

The application allows users to register their name, generate a unique QR code, download the QR code, scan the QR code for presence, and view attendance data.

Instead of using a local database such as SQLite, this version uses **Google Sheets as the storage**. This makes the project easier to demonstrate because the attendance data can be viewed directly in a spreadsheet.

The main concept is:

```txt
Next.js Web App
  → Register User
  → Generate QR Code
  → Scan QR Code
  → Save Attendance to Google Sheets
  → Display Attendance Table
```

---

## 2. Project Goal

The goal of this project is to build a simple and clean QR-based attendance web application that is integrated with Google Sheets.

The system should be able to:

1. Register a user by name.
2. Generate a unique QR code for each user.
3. Save registered user data to Google Sheets.
4. Download the generated QR code.
5. Scan QR codes for presence.
6. Validate scanned QR codes against registered users.
7. Prevent duplicate attendance scans.
8. Save attendance data to Google Sheets.
9. Display presence data in a web table.
10. Display all registered users.

---

## 3. Portfolio Value

This project is suitable for portfolio because it demonstrates:

1. Next.js frontend development.
2. SPA-style page interaction.
3. QR code generation.
4. QR code scanning using camera.
5. Google Sheets API integration.
6. Server-side API handling.
7. External storage integration.
8. Simple attendance business flow.
9. Clean UI and user flow.
10. Deployable demo concept.

Suggested portfolio description:

```txt
QR Code Presence Web is a simple attendance system built with Next.js and integrated with Google Sheets. Users can register their name, generate a downloadable QR code, scan attendance using a camera, and automatically store the attendance result in a spreadsheet.
```

---

## 4. Main Pages

The application consists of 3 main pages:

| Page | Route | Purpose |
|---|---|---|
| Landing Page | `/` | Main entry page with CTA buttons |
| Scan QR Presence Page | `/scan` | Register user, generate QR, download QR, and scan QR |
| Presence Table Page | `/presence` | View attendance records and registered users |

---

## 5. Recommended Tech Stack

| Area | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Storage | Google Sheets |
| API Integration | Google Sheets API |
| Google API Client | `googleapis` |
| QR Code Generator | `qrcode` |
| QR Code Scanner | `html5-qrcode` |
| Unique Code Generator | `nanoid` |

Recommended final stack:

```txt
Next.js + TypeScript + Tailwind CSS + Google Sheets API + qrcode + html5-qrcode + nanoid
```

---

## 6. Storage Decision

## 6.1 Selected Storage: Google Sheets

Google Sheets is selected because:

1. The project is for portfolio/demo.
2. The data can be viewed directly in a spreadsheet.
3. It is easier to demonstrate than local-only storage.
4. It can work better for Vercel deployment compared to SQLite.
5. It shows external API integration.
6. It does not require database setup like Supabase or PostgreSQL.
7. It is enough for simple attendance data.

## 6.2 Why Not SQLite

SQLite is simple for local development, but it is not ideal for deployment on Vercel because app data should not depend on a local writable database file.

For a portfolio demo, Google Sheets is more practical because the app can be deployed online while the data is stored externally.

## 6.3 Important Note

Google Sheets is suitable for simple demo and small-scale data.

For a production attendance system, a real database such as PostgreSQL, MySQL, Supabase, Neon, or PlanetScale would be more suitable.

---

# 7. Google Sheets Structure

Create one Google Spreadsheet with 2 sheets:

1. `RegisteredUsers`
2. `Presences`

---

## 7.1 Sheet: RegisteredUsers

This sheet stores all users who registered and generated QR codes.

### Sheet Name

```txt
RegisteredUsers
```

### Columns

| Column | Field | Description |
|---|---|---|
| A | id | Unique user ID |
| B | name | Registered user name |
| C | uniqueCode | QR unique code |
| D | qrPayload | QR content |
| E | registeredAt | Registration timestamp |

### Example Data

| id | name | uniqueCode | qrPayload | registeredAt |
|---|---|---|---|---|
| user_x8d2a1 | John Doe | USR-a8f7c2d9 | USR-a8f7c2d9 | 2026-07-02 10:00:00 |

---

## 7.2 Sheet: Presences

This sheet stores attendance data from QR scans.

### Sheet Name

```txt
Presences
```

### Columns

| Column | Field | Description |
|---|---|---|
| A | id | Unique presence ID |
| B | userId | Related registered user ID |
| C | name | Registered user name |
| D | uniqueCode | Scanned unique code |
| E | status | Presence status |
| F | scannedAt | Scan timestamp |

### Example Data

| id | userId | name | uniqueCode | status | scannedAt |
|---|---|---|---|---|---|
| presence_9s2k1m | user_x8d2a1 | John Doe | USR-a8f7c2d9 | present | 2026-07-02 10:15:00 |

---

# 8. User Roles

## 8.1 Visitor / Participant

The participant can:

1. Open the scan page.
2. Click **Add Your Data**.
3. Input their name.
4. Generate QR code.
5. Download QR code.
6. Show QR code for attendance scanning.

## 8.2 Operator / Admin

The operator can:

1. Open the scan page.
2. Scan participant QR codes.
3. View attendance data.
4. View all registered users.

For MVP, login/authentication is not required.

---

# 9. Feature Scope

## 9.1 Included Features

1. Landing page.
2. Scan QR presence page.
3. Presence table page.
4. Add user modal.
5. Name input form.
6. Unique code generation.
7. Google Sheets registered user storage.
8. QR code generation.
9. QR code download.
10. QR code scanner.
11. Presence recording to Google Sheets.
12. Duplicate scan prevention.
13. Presence table.
14. Registered users modal.

## 9.2 Not Included in MVP

1. Login/authentication.
2. Role-based access.
3. Multiple events/sessions.
4. Local database.
5. Supabase integration.
6. SQLite integration.
7. Email notification.
8. WhatsApp notification.
9. PDF export.
10. Excel export.
11. Advanced dashboard.
12. QR expiration.

---

# 10. Page Requirements

---

## 10.1 Landing Page

### Route

```txt
/
```

### Purpose

The landing page is the first page that users see. It provides quick navigation to the main features.

### UI Elements

1. Application title.
2. Short description.
3. CTA button: **Scan QR Presence**
4. CTA button: **Presence Table**

### Suggested Text

Title:

```txt
QR Code Presence Web
```

Description:

```txt
A simple QR-based presence system for registering users, generating QR codes, scanning attendance, and saving attendance data to Google Sheets.
```

Buttons:

```txt
Scan QR Presence
Presence Table
```

### Button Navigation

| Button | Target Route |
|---|---|
| Scan QR Presence | `/scan` |
| Presence Table | `/presence` |

---

## 10.2 Scan QR Presence Page

### Route

```txt
/scan
```

### Purpose

The scan page is used to scan QR codes for presence. It also allows users to register their data and generate their own QR code.

### Main UI Elements

1. Page title: **Scan QR Presence**
2. QR scanner area.
3. Small button: **Add Your Data**
4. Register user modal.
5. Name input field.
6. Generate QR button.
7. QR code preview.
8. Download QR button.
9. Scan result message.

---

## 10.3 Add Your Data Modal

### Trigger

The modal appears when the user clicks:

```txt
Add Your Data
```

### Modal Fields

| Field | Type | Required | Description |
|---|---|---|---|
| Name | Text | Yes | User/participant name |

### Modal Actions

| Button | Behavior |
|---|---|
| Generate QR Code | Save user to Google Sheets and generate QR code |
| Close | Close modal |

### Register Flow

1. User clicks **Add Your Data**.
2. System opens modal.
3. User inputs name.
4. User clicks **Generate QR Code**.
5. System validates the name.
6. System generates a unique code.
7. System saves user data to `RegisteredUsers` sheet.
8. System generates QR code instantly.
9. System displays the QR code.
10. User can download the QR code.

---

## 10.4 QR Code Behavior

Each registered user receives one unique QR code.

### QR Code Payload

For MVP, use simple text payload:

```txt
USR-xxxxxxxx
```

Example:

```txt
USR-a8f7c2d9
```

The payload should match the `uniqueCode` stored in the `RegisteredUsers` sheet.

### QR Code Rules

1. Each QR code must be unique.
2. Each user has one unique code.
3. The QR code can be downloaded as PNG.
4. The QR code is used for presence scanning.
5. The QR code does not expire in MVP.

---

## 10.5 Scan Flow

1. Operator opens `/scan`.
2. Browser asks for camera permission.
3. Operator scans user QR code.
4. System reads the QR code payload.
5. System checks whether the unique code exists in `RegisteredUsers`.
6. If the code exists, system checks duplicate presence in `Presences`.
7. If no duplicate is found, system appends a new presence row to `Presences`.
8. If the code does not exist, system shows invalid QR message.
9. If the user has already been scanned, system shows duplicate message.

### Scan Result Messages

| Condition | Message |
|---|---|
| Valid scan | `Presence recorded successfully.` |
| Duplicate scan | `This user has already been recorded.` |
| Invalid QR | `Invalid QR code.` |
| Camera permission denied | `Camera access is required to scan QR codes.` |
| Google Sheets error | `Unable to save attendance data.` |

---

## 10.6 Presence Table Page

### Route

```txt
/presence
```

### Purpose

The presence table page displays attendance data from Google Sheets.

### Main UI Elements

1. Page title: **Presence Table**
2. Presence data table.
3. Search input.
4. Button: **Show Registered Users**
5. Registered users modal.
6. Refresh button.

### Presence Table Columns

| Column | Description |
|---|---|
| No | Row number |
| Name | Registered user name |
| Unique Code | User QR unique code |
| Status | Present / Not Present |
| Presence Time | QR scan time |
| Registered At | User registration time |

### Status Rules

| Condition | Status |
|---|---|
| User has scan record in `Presences` | Present |
| User has no scan record in `Presences` | Not Present |

---

## 10.7 Registered Users Modal

### Trigger

The modal appears when the user clicks:

```txt
Show Registered Users
```

### Purpose

This modal shows all users who have registered, whether they have scanned their QR code or not.

### Registered Users Table Columns

| Column | Description |
|---|---|
| No | Row number |
| Name | Registered user name |
| Unique Code | User QR unique code |
| Registered At | Registration time |
| Presence Status | Present / Not Present |

---

# 11. Google API Setup

## 11.1 Setup Steps

1. Create a Google Cloud Project.
2. Enable **Google Sheets API**.
3. Create a **Service Account**.
4. Create a JSON key for the service account.
5. Copy the service account email.
6. Create a Google Spreadsheet.
7. Add 2 sheets:
   - `RegisteredUsers`
   - `Presences`
8. Share the spreadsheet with the service account email.
9. Give the service account **Editor** access.
10. Store the credentials in `.env.local`.

---

## 11.2 Environment Variables

Create this file:

```txt
.env.local
```

Add:

```env
GOOGLE_SHEET_ID=
GOOGLE_CLIENT_EMAIL=
GOOGLE_PRIVATE_KEY=
```

Important rules:

1. Do not expose these variables with `NEXT_PUBLIC_`.
2. Use these variables only on the server side.
3. Keep the service account private key secret.
4. When storing the private key in `.env.local`, replace line breaks with `\n`.

Example private key format:

```env
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY_HERE\n-----END PRIVATE KEY-----\n"
```

---

# 12. API / Server Action Requirements

The app can use either API routes or Server Actions.

For this project, the recommended approach is:

```txt
Use Next.js Server Actions or Route Handlers for Google Sheets operations.
```

Because Google credentials must stay on the server, all Google Sheets read/write operations must run on the server side.

---

## 12.1 Register User Action

Action name:

```txt
registerUser
```

### Input

```ts
{
  name: string;
}
```

### Process

1. Validate name.
2. Generate user ID.
3. Generate unique code.
4. Create QR payload.
5. Append user data to `RegisteredUsers` sheet.
6. Return registered user data.

### Output

```ts
{
  id: string;
  name: string;
  uniqueCode: string;
  qrPayload: string;
  registeredAt: string;
}
```

---

## 12.2 Record Presence Action

Action name:

```txt
recordPresence
```

### Input

```ts
{
  uniqueCode: string;
}
```

### Process

1. Receive scanned QR result.
2. Read `RegisteredUsers` sheet.
3. Find user by `uniqueCode`.
4. If user does not exist, return invalid response.
5. Read `Presences` sheet.
6. Check if the user already has a presence record.
7. If already exists, return duplicate response.
8. If valid, append a new row to `Presences`.
9. Return success response.

### Success Output

```ts
{
  status: "success";
  message: "Presence recorded successfully.";
}
```

### Duplicate Output

```ts
{
  status: "duplicate";
  message: "This user has already been recorded.";
}
```

### Invalid Output

```ts
{
  status: "invalid";
  message: "Invalid QR code.";
}
```

### Error Output

```ts
{
  status: "error";
  message: "Unable to save attendance data.";
}
```

---

## 12.3 Get Presence List Action

Action name:

```txt
getPresenceList
```

### Process

1. Read all rows from `RegisteredUsers`.
2. Read all rows from `Presences`.
3. Merge data by `uniqueCode`.
4. Return users with their presence status.

### Output

```ts
[
  {
    id: string;
    name: string;
    uniqueCode: string;
    presenceStatus: "present" | "not_present";
    scannedAt: string | null;
    registeredAt: string;
  }
]
```

---

## 12.4 Get Registered Users Action

Action name:

```txt
getRegisteredUsers
```

### Process

1. Read all rows from `RegisteredUsers`.
2. Read all rows from `Presences`.
3. Merge presence status.
4. Return all registered users.

### Output

```ts
[
  {
    id: string;
    name: string;
    uniqueCode: string;
    registeredAt: string;
    presenceStatus: "present" | "not_present";
  }
]
```

---

# 13. Suggested Folder Structure

```txt
src/
  app/
    page.tsx
    scan/
      page.tsx
    presence/
      page.tsx
    api/
      register/
        route.ts
      presence/
        route.ts
      registered-users/
        route.ts
  actions/
    user.actions.ts
    presence.actions.ts
  components/
    LandingHero.tsx
    QRScanner.tsx
    RegisterUserModal.tsx
    QRCodePreview.tsx
    PresenceTable.tsx
    RegisteredUsersModal.tsx
  lib/
    googleSheets.ts
    qr.ts
    utils.ts
  types/
    user.ts
    presence.ts
.env.local
```

Note:

```txt
You can choose either `app/api/*/route.ts` or Server Actions.
Do not use both unless needed.
```

For beginner-friendly implementation, API routes may be easier to test.

---

# 14. Main User Flow

```txt
Landing Page
  ├── Scan QR Presence
  │     ├── Add Your Data
  │     ├── Input Name
  │     ├── Save User to RegisteredUsers Sheet
  │     ├── Generate QR Code
  │     ├── Download QR Code
  │     └── Scan QR for Presence
  │           ├── Validate Registered User
  │           ├── Check Duplicate Presence
  │           └── Save Attendance to Presences Sheet
  │
  └── Presence Table
        ├── Read RegisteredUsers Sheet
        ├── Read Presences Sheet
        ├── Merge Data
        ├── View Presence Records
        └── Show Registered Users
```

---

# 15. Development Commands

## 15.1 Create Next.js Project

```bash
npx create-next-app@latest qr-presence-web
```

Recommended options:

```txt
TypeScript: Yes
ESLint: Yes
Tailwind CSS: Yes
src directory: Yes
App Router: Yes
Turbopack: Optional
Import alias: Yes
```

Enter project folder:

```bash
cd qr-presence-web
```

---

## 15.2 Install Dependencies

```bash
npm install googleapis qrcode html5-qrcode nanoid
npm install -D @types/qrcode
```

---

## 15.3 Run Development Server

```bash
npm run dev
```

---

# 16. To-Do List

---

## Phase 1 — Project Setup

- [ ] Create Next.js project.
- [ ] Enable TypeScript.
- [ ] Enable Tailwind CSS.
- [ ] Use App Router.
- [ ] Create `/`, `/scan`, and `/presence` routes.
- [ ] Create basic layout.
- [ ] Create navigation between pages.
- [ ] Install required dependencies.

---

## Phase 2 — Google Sheets Setup

- [ ] Create Google Cloud Project.
- [ ] Enable Google Sheets API.
- [ ] Create Service Account.
- [ ] Generate Service Account JSON key.
- [ ] Create Google Spreadsheet.
- [ ] Create `RegisteredUsers` sheet.
- [ ] Create `Presences` sheet.
- [ ] Add header columns to each sheet.
- [ ] Share spreadsheet with service account email.
- [ ] Add `.env.local` variables.
- [ ] Create `src/lib/googleSheets.ts`.

---

## Phase 3 — Google Sheets Helper

- [ ] Create Google auth client.
- [ ] Create function to read `RegisteredUsers`.
- [ ] Create function to read `Presences`.
- [ ] Create function to append user row.
- [ ] Create function to append presence row.
- [ ] Create function to find user by unique code.
- [ ] Create function to check duplicate presence.

---

## Phase 4 — Landing Page

- [ ] Create landing hero.
- [ ] Add app title.
- [ ] Add short description.
- [ ] Add **Scan QR Presence** button.
- [ ] Add **Presence Table** button.
- [ ] Connect buttons to correct routes.
- [ ] Make layout responsive.

---

## Phase 5 — Register User Modal

- [ ] Create **Add Your Data** button on scan page.
- [ ] Create modal component.
- [ ] Add name input.
- [ ] Add validation for empty name.
- [ ] Create `registerUser` action or API route.
- [ ] Generate user ID.
- [ ] Generate unique code.
- [ ] Save user to `RegisteredUsers` sheet.
- [ ] Return user data to frontend.

Suggested unique code format:

```txt
USR-xxxxxxxx
```

Example generator concept:

```ts
const uniqueCode = `USR-${nanoid(8)}`;
```

---

## Phase 6 — QR Code Generation

- [ ] Install and configure `qrcode`.
- [ ] Generate QR code from `uniqueCode`.
- [ ] Display QR code after user registration.
- [ ] Add QR code download button.
- [ ] Save QR code as PNG when downloaded.

QR content:

```txt
USR-xxxxxxxx
```

---

## Phase 7 — QR Scanner

- [ ] Create QR scanner component.
- [ ] Request camera access.
- [ ] Read QR code result.
- [ ] Prevent rapid repeated scan.
- [ ] Send scanned code to `recordPresence`.
- [ ] Show scan result message.
- [ ] Handle camera permission error.
- [ ] Handle invalid QR code.
- [ ] Handle Google Sheets error.

---

## Phase 8 — Presence Recording

- [ ] Create `recordPresence` action or API route.
- [ ] Find user by unique code in `RegisteredUsers`.
- [ ] Return invalid response if user is not found.
- [ ] Check duplicate presence in `Presences`.
- [ ] Return duplicate response if already scanned.
- [ ] Append presence row if valid.
- [ ] Return success response.

---

## Phase 9 — Presence Table

- [ ] Create `getPresenceList` action or API route.
- [ ] Read `RegisteredUsers`.
- [ ] Read `Presences`.
- [ ] Merge data by unique code.
- [ ] Display all registered users.
- [ ] Show presence status.
- [ ] Show scanned time if present.
- [ ] Show registered time.
- [ ] Add search by name.
- [ ] Add refresh button.
- [ ] Add empty state.

---

## Phase 10 — Registered Users Modal

- [ ] Add **Show Registered Users** button.
- [ ] Create registered users modal.
- [ ] Create `getRegisteredUsers` action or API route.
- [ ] Display all registered users.
- [ ] Show name.
- [ ] Show unique code.
- [ ] Show registration time.
- [ ] Show presence status.
- [ ] Add close button.

---

## Phase 11 — UI Polish

- [ ] Use clean card layout.
- [ ] Add consistent button styling.
- [ ] Add status badges.
- [ ] Add loading state.
- [ ] Add success/error alert.
- [ ] Make scanner layout mobile-friendly.
- [ ] Make table responsive.
- [ ] Add simple empty state message.
- [ ] Add portfolio-friendly visual style.

---

## Phase 12 — Testing

- [ ] Test landing page navigation.
- [ ] Test user registration.
- [ ] Test empty name validation.
- [ ] Test Google Sheets append user.
- [ ] Test QR code generation.
- [ ] Test QR code download.
- [ ] Test valid QR scan.
- [ ] Test duplicate QR scan.
- [ ] Test invalid QR scan.
- [ ] Test Google Sheets append presence.
- [ ] Test presence table.
- [ ] Test registered users modal.
- [ ] Test on mobile browser.
- [ ] Test camera permission.
- [ ] Test after deployment.

---

# 17. Acceptance Criteria

The project is complete when:

1. Landing page has 2 CTA buttons.
2. User can go to scan page.
3. User can open **Add Your Data** modal.
4. User can input name.
5. System generates a unique code.
6. System saves user data to Google Sheets.
7. System generates QR code instantly.
8. User can download QR code.
9. Scanner can read generated QR code.
10. Valid QR scan creates a presence record in Google Sheets.
11. Duplicate QR scan is rejected.
12. Invalid QR scan shows error message.
13. Presence table shows attendance records from Google Sheets.
14. Registered users modal shows all users from Google Sheets.
15. App works on desktop and mobile browser.
16. App can be demonstrated as a portfolio project.

---

# 18. Future Improvements

1. Add admin login.
2. Add event/session support.
3. Add reset attendance button.
4. Add delete user button.
5. Add export CSV.
6. Add manual check-in.
7. Add QR code expiration.
8. Add dashboard summary.
9. Add dark mode.
10. Add multiple spreadsheet support.
11. Add attendance session date filter.
12. Add deployment documentation.

---

# 19. Final Development Direction

For this portfolio/demo project, use:

```txt
Next.js + TypeScript + Tailwind CSS + Google Sheets API
```

This approach is more suitable than SQLite for an online portfolio demo because the app can be deployed to Vercel while the attendance data is stored and displayed directly in Google Sheets.

The project should prioritize:

1. Simple functionality.
2. Clean UI.
3. Easy demonstration.
4. Visible spreadsheet integration.
5. QR code presence workflow.
