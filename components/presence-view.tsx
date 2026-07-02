"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";
import { Modal } from "@/components/modal";
import { Alert, Button, StatusBadge } from "@/components/ui";
import { UserQrModal } from "@/components/user-qr-modal";
import type { ApiResponse, PresenceListItem } from "@/types/domain";

function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat("en", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(date);
}

function UserRows({
  users,
  onShowQr,
}: {
  users: PresenceListItem[];
  onShowQr: (user: PresenceListItem) => void;
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200">
      <table className="w-full min-w-[760px] border-collapse text-left text-sm">
        <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
          <tr>
            {["No.", "Participant", "Unique code", "Status", "Presence time", "Registered", "Action"].map((heading) => (
              <th className="px-5 py-4 font-semibold" key={heading}>{heading}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {users.map((user, index) => (
            <tr className="bg-white" key={user.id}>
              <td className="px-5 py-4 text-zinc-500">{index + 1}</td>
              <td className="px-5 py-4 font-medium text-zinc-950">{user.name}</td>
              <td className="px-5 py-4 font-mono text-xs text-zinc-600">{user.uniqueCode}</td>
              <td className="px-5 py-4"><StatusBadge present={user.presenceStatus === "present"} /></td>
              <td className="px-5 py-4 text-zinc-600">{formatDate(user.scannedAt)}</td>
              <td className="px-5 py-4 text-zinc-600">{formatDate(user.registeredAt)}</td>
              <td className="px-5 py-4">
                <Button onClick={() => onShowQr(user)} variant="secondary">
                  Show QR
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PresenceView() {
  const [users, setUsers] = useState<PresenceListItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<PresenceListItem | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState("");

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/presence", { cache: "no-store" });
      const result = (await response.json()) as ApiResponse<PresenceListItem[]>;
      if (!result.success) {
        setError(result.error);
        return;
      }
      setUsers(result.data);
    } catch {
      setError("Unable to load attendance data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const task = window.setTimeout(() => void loadUsers(), 0);
    return () => window.clearTimeout(task);
  }, [loadUsers]);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return query
      ? users.filter((user) => user.name.toLocaleLowerCase().includes(query))
      : users;
  }, [search, users]);

  async function showQr(user: PresenceListItem) {
    const dataUrl = await QRCode.toDataURL(user.qrPayload, {
      width: 320,
      margin: 2,
      color: { dark: "#18181b", light: "#ffffff" },
    });
    setQrDataUrl(dataUrl);
    setSelectedUser(user);
    setModalOpen(false);
  }

  if (loading) {
    return <div className="rounded-xl border border-zinc-200 p-8 text-sm text-zinc-600">Loading attendance data…</div>;
  }

  if (error) {
    return (
      <div className="space-y-4">
        <Alert>{error} Confirm the Google Sheets configuration and try again.</Alert>
        <Button onClick={() => void loadUsers()} variant="secondary">Retry</Button>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full max-w-sm">
          <label className="text-sm font-semibold text-zinc-800" htmlFor="search">Search participants</label>
          <input
            className="mt-2 min-h-11 w-full rounded-lg border border-zinc-300 px-3.5 text-sm"
            id="search"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name"
            type="search"
            value={search}
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setModalOpen(true)} variant="secondary">Show registered users</Button>
          <Button onClick={() => void loadUsers()}>Refresh data</Button>
        </div>
      </div>
      {filtered.length ? (
        <UserRows onShowQr={(user) => void showQr(user)} users={filtered} />
      ) : (
        <div className="rounded-xl border border-dashed border-zinc-300 px-6 py-14 text-center">
          <h2 className="font-semibold text-zinc-900">No participants found</h2>
          <p className="mt-2 text-sm text-zinc-600">
            {users.length ? "Try a different participant name." : "Register a participant from the scan page to begin."}
          </p>
        </div>
      )}
      <Modal
        description={`${users.length} participant${users.length === 1 ? "" : "s"} registered.`}
        onClose={() => setModalOpen(false)}
        open={modalOpen}
        title="Registered users"
      >
        <div className="space-y-3">
          {users.length ? users.map((user) => (
            <div className="flex items-center justify-between gap-4 rounded-lg border border-zinc-200 p-4" key={user.id}>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-950">{user.name}</p>
                <p className="mt-1 font-mono text-xs text-zinc-500">{user.uniqueCode}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <StatusBadge present={user.presenceStatus === "present"} />
                <Button onClick={() => void showQr(user)} variant="secondary">
                  Show QR
                </Button>
              </div>
            </div>
          )) : <p className="text-sm text-zinc-600">No registered users yet.</p>}
        </div>
      </Modal>
      <UserQrModal
        dataUrl={qrDataUrl}
        onClose={() => {
          setSelectedUser(null);
          setQrDataUrl("");
        }}
        user={selectedUser}
      />
    </>
  );
}
