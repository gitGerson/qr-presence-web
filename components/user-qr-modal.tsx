"use client";

import Image from "next/image";
import { Modal } from "@/components/modal";
import type { RegisteredUser } from "@/types/domain";

export function UserQrModal({
  user,
  dataUrl,
  onClose,
}: {
  user: RegisteredUser | null;
  dataUrl: string;
  onClose: () => void;
}) {
  return (
    <Modal
      description="Use this reusable code when recording attendance."
      onClose={onClose}
      open={user !== null}
      title="Participant QR code"
    >
      {user ? (
        <div className="text-center">
          <Image
            alt={`QR code for ${user.name}`}
            className="mx-auto h-64 w-64"
            height={256}
            src={dataUrl}
            unoptimized
            width={256}
          />
          <p className="mt-4 font-semibold text-zinc-950">{user.name}</p>
          <p className="mt-1 font-mono text-sm text-zinc-600">{user.uniqueCode}</p>
          <a
            className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-green-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
            download={`qr-presence-${user.uniqueCode}.png`}
            href={dataUrl}
          >
            Download QR code
          </a>
        </div>
      ) : null}
    </Modal>
  );
}
