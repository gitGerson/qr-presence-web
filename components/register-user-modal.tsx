"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { Modal } from "@/components/modal";
import { Alert, Button } from "@/components/ui";
import type { ApiResponse, RegisteredUser } from "@/types/domain";

export function RegisterUserModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [user, setUser] = useState<RegisteredUser | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      const result = (await response.json()) as ApiResponse<RegisteredUser>;

      if (!result.success) {
        setError(result.error);
        return;
      }

      const dataUrl = await QRCode.toDataURL(result.data.qrPayload, {
        width: 320,
        margin: 2,
        color: { dark: "#18181b", light: "#ffffff" },
      });
      setUser(result.data);
      setQrDataUrl(dataUrl);
    } catch {
      setError("Unable to register your data. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetAndClose() {
    setName("");
    setUser(null);
    setQrDataUrl("");
    setError("");
    onClose();
  }

  return (
    <Modal
      description="Enter your name to create a reusable attendance QR code."
      onClose={resetAndClose}
      open={open}
      title={user ? "Your QR code" : "Add your data"}
    >
      {user ? (
        <div className="text-center">
          <Alert tone="success">Registration saved. Keep this QR code for attendance.</Alert>
          <Image
            alt={`QR code for ${user.name}`}
            className="mx-auto mt-6 h-64 w-64"
            height="256"
            src={qrDataUrl}
            unoptimized
            width="256"
          />
          <p className="mt-4 font-semibold text-zinc-950">{user.name}</p>
          <p className="mt-1 font-mono text-sm text-zinc-600">{user.uniqueCode}</p>
          <a
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
            download={`qr-presence-${user.uniqueCode}.png`}
            href={qrDataUrl}
          >
            Download QR code
          </a>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={submit}>
          <div>
            <label className="text-sm font-semibold text-zinc-800" htmlFor="name">
              Participant name
            </label>
            <input
              autoComplete="name"
              autoFocus
              className="mt-2 min-h-11 w-full rounded-lg border border-zinc-300 px-3.5 text-zinc-950 placeholder:text-zinc-400"
              id="name"
              maxLength={80}
              minLength={2}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your full name"
              required
              value={name}
            />
          </div>
          {error ? <Alert>{error}</Alert> : null}
          <Button className="w-full" disabled={submitting} type="submit">
            {submitting ? "Generating QR code…" : "Generate QR code"}
          </Button>
        </form>
      )}
    </Modal>
  );
}
