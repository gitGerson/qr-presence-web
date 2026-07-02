"use client";

import { useState } from "react";
import { QrScanner } from "@/components/qr-scanner";
import { RegisterUserModal } from "@/components/register-user-modal";
import { Button, PageContainer } from "@/components/ui";

export default function ScanPage() {
  const [registerOpen, setRegisterOpen] = useState(false);
  return (
    <PageContainer>
      <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <section>
          <p className="text-sm font-semibold text-green-700">QR attendance</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">Scan QR presence</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-zinc-600">
            Scan a registered participant code to record attendance once in Google Sheets.
          </p>
          <div className="mt-10 rounded-xl border border-green-200 bg-green-50 p-6">
            <h2 className="font-semibold text-green-950">Need a QR code?</h2>
            <p className="mt-2 text-sm leading-6 text-green-800">
              Register your name, then download the generated code for future attendance scans.
            </p>
            <Button className="mt-5" onClick={() => setRegisterOpen(true)}>Add your data</Button>
          </div>
        </section>
        <section aria-labelledby="scanner-title">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-zinc-950" id="scanner-title">Camera scanner</h2>
            <p className="mt-1 text-sm text-zinc-600">Camera access remains active only while the scanner is running.</p>
          </div>
          <QrScanner />
        </section>
      </div>
      <RegisterUserModal onClose={() => setRegisterOpen(false)} open={registerOpen} />
    </PageContainer>
  );
}
