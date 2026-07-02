"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Alert, Button } from "@/components/ui";
import type { ApiResponse, PresenceRecord } from "@/types/domain";

type Feedback = {
  tone: "success" | "error" | "warning";
  message: string;
};

export function QrScanner() {
  const scannerRef = useRef<import("html5-qrcode").Html5Qrcode | null>(null);
  const startedRef = useRef(false);
  const submittingRef = useRef(false);
  const lastScanRef = useRef({ value: "", time: 0 });
  const [active, setActive] = useState(false);
  const [starting, setStarting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const stopScanner = useCallback(async () => {
    if (scannerRef.current && startedRef.current) {
      try {
        await scannerRef.current.stop();
      } catch {
        // The camera may already be stopped by the browser.
      }
    }
    scannerRef.current?.clear();
    scannerRef.current = null;
    startedRef.current = false;
    setActive(false);
  }, []);

  const submitScan = useCallback(
    async (uniqueCode: string) => {
      const now = Date.now();
      if (
        submittingRef.current ||
        (lastScanRef.current.value === uniqueCode &&
          now - lastScanRef.current.time < 5000)
      ) {
        return;
      }

      submittingRef.current = true;
      lastScanRef.current = { value: uniqueCode, time: now };
      await stopScanner();

      try {
        const response = await fetch("/api/presence", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ uniqueCode }),
        });
        const result = (await response.json()) as ApiResponse<PresenceRecord>;

        if (result.success) {
          setFeedback({
            tone: "success",
            message: result.message ?? "Presence recorded successfully.",
          });
        } else {
          setFeedback({
            tone: "error",
            message: result.error,
          });
        }
      } catch {
        setFeedback({
          tone: "error",
          message: "Unable to save attendance data.",
        });
      } finally {
        submittingRef.current = false;
      }
    },
    [stopScanner],
  );

  async function startScanner() {
    setStarting(true);
    setFeedback(null);

    try {
      const { Html5Qrcode } = await import("html5-qrcode");
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;
      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => void submitScan(decodedText.trim()),
        () => undefined,
      );
      startedRef.current = true;
      setActive(true);
    } catch {
      scannerRef.current?.clear();
      scannerRef.current = null;
      setFeedback({
        tone: "error",
        message: "Camera access is required to scan QR codes.",
      });
    } finally {
      setStarting(false);
    }
  }

  useEffect(() => {
    return () => {
      void stopScanner();
    };
  }, [stopScanner]);

  return (
    <div>
      {feedback?.tone === "success" ? (
        <div
          aria-live="polite"
          className="fixed right-4 top-20 z-40 w-[calc(100%-2rem)] max-w-sm rounded-xl border border-green-200 bg-white p-4 shadow-xl"
          role="status"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold text-green-800">{feedback.message}</p>
              <p className="mt-1 text-sm leading-6 text-zinc-600">
                Check the presence page to confirm the recorded attendance.
              </p>
              <Link
                className="mt-3 inline-block text-sm font-semibold text-green-700 underline underline-offset-4"
                href="/presence"
              >
                View presence page
              </Link>
            </div>
            <button
              aria-label="Close success notification"
              className="text-sm font-semibold text-zinc-500 hover:text-zinc-900"
              onClick={() => setFeedback(null)}
              type="button"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
      <div
        className="flex min-h-72 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50"
        id="qr-reader"
      >
        {!active && !starting ? (
          <p className="max-w-xs px-6 text-center text-sm leading-6 text-zinc-500">
            Start the camera and hold a participant QR code inside the frame.
          </p>
        ) : null}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        {!active ? (
          <Button disabled={starting} onClick={startScanner}>
            {starting ? "Starting camera…" : "Start camera"}
          </Button>
        ) : (
          <Button onClick={() => void stopScanner()} variant="secondary">
            Stop camera
          </Button>
        )}
      </div>
      {feedback && feedback.tone !== "success" ? (
        <div className="mt-5">
          <Alert tone={feedback.tone}>{feedback.message}</Alert>
        </div>
      ) : null}
    </div>
  );
}
