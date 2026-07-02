import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({
  className = "",
  variant = "primary",
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "bg-green-700 text-white hover:bg-green-800 disabled:bg-green-300"
      : "border border-zinc-300 bg-white text-zinc-800 hover:border-green-700 hover:text-green-800 disabled:text-zinc-400";

  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed ${variantClass} ${className}`}
      {...props}
    />
  );
}

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      {children}
    </main>
  );
}

export function Alert({
  children,
  tone = "error",
}: {
  children: ReactNode;
  tone?: "success" | "error" | "warning";
}) {
  const tones = {
    success: "border-green-200 bg-green-50 text-green-800",
    error: "border-red-200 bg-red-50 text-red-800",
    warning: "border-amber-200 bg-amber-50 text-amber-800",
  };

  return (
    <div className={`rounded-lg border px-4 py-3 text-sm ${tones[tone]}`} role="status">
      {children}
    </div>
  );
}

export function StatusBadge({ present }: { present: boolean }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        present
          ? "bg-green-100 text-green-800"
          : "bg-zinc-100 text-zinc-600"
      }`}
    >
      {present ? "Present" : "Not Present"}
    </span>
  );
}
