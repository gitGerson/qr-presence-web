import type { Metadata } from "next";
import { PresenceView } from "@/components/presence-view";
import { PageContainer } from "@/components/ui";

export const metadata: Metadata = { title: "Presence Table" };

export default function PresencePage() {
  return (
    <PageContainer>
      <header className="mb-10 max-w-2xl">
        <p className="text-sm font-semibold text-green-700">Attendance records</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">Presence table</h1>
        <p className="mt-5 text-base leading-7 text-zinc-600">
          Review every registered participant and their attendance status from Google Sheets.
        </p>
      </header>
      <PresenceView />
    </PageContainer>
  );
}
