import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link className="text-base font-semibold tracking-tight text-zinc-950" href="/">
          QR Presence
        </Link>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-4 text-sm font-medium text-zinc-600 sm:gap-6">
            <li>
              <Link className="transition hover:text-green-700" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-green-700" href="/scan">
                Scan
              </Link>
            </li>
            <li>
              <Link className="transition hover:text-green-700" href="/presence">
                Presence
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
