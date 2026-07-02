import Link from "next/link";
import { PageContainer } from "@/components/ui";

const features = [
  ["01", "Register once", "Add a participant name and create a unique attendance identity."],
  ["02", "Generate and scan", "Download the QR code, then scan it with a phone or laptop camera."],
  ["03", "Review presence", "See present and not-present participants from one simple table."],
];

export default function Home() {
  return (
    <PageContainer>
      <section className="grid items-end gap-12 border-b border-zinc-200 pb-16 lg:grid-cols-[1.4fr_0.6fr] lg:pb-24">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-green-700">
            Google Sheets attendance
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em] text-zinc-950 sm:text-6xl lg:text-7xl">
            Attendance that starts with one scan.
          </h1>
        </div>
        <div>
          <p className="max-w-md text-base leading-7 text-zinc-600">
            Register participants, issue reusable QR codes, and record presence directly in Google Sheets.
          </p>
          <div className="mt-7 flex flex-col gap-3">
            <Link className="inline-flex min-h-12 items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white transition hover:bg-green-800" href="/scan">
              Scan QR presence
            </Link>
            <Link className="inline-flex min-h-12 items-center justify-center rounded-lg border border-zinc-300 px-5 text-sm font-semibold text-zinc-800 transition hover:border-green-700 hover:text-green-800" href="/presence">
              View presence table
            </Link>
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-20" aria-labelledby="workflow-title">
        <div className="mb-10 max-w-xl">
          <p className="text-sm font-semibold text-green-700">How it works</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950" id="workflow-title">
            A clear workflow for a simple attendance demo.
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-xl border border-zinc-200 bg-zinc-200 md:grid-cols-3">
          {features.map(([number, title, description]) => (
            <article className="bg-white p-7 sm:p-8" key={number}>
              <p className="font-mono text-xs font-semibold text-green-700">{number}</p>
              <h3 className="mt-10 text-lg font-semibold text-zinc-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{description}</p>
            </article>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
