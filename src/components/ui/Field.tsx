import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export const FieldLabel = ({ children }: { children: string }) => (
  <label className="mb-1 block text-sm font-semibold tracking-wide text-[var(--muted)]">{children}</label>
);

export const TextInput = (props: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className={`min-h-12 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-base text-[var(--ink)] outline-none transition hover:border-[var(--line-strong)] hover:bg-[var(--panel-muted)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[rgba(140,106,83,0.35)] ${props.className ?? ""}`.trim()}
  />
);

export const SelectInput = (props: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    {...props}
    className={`min-h-12 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-base text-[var(--ink)] outline-none transition hover:border-[var(--line-strong)] hover:bg-[var(--panel-muted)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[rgba(140,106,83,0.35)] ${props.className ?? ""}`.trim()}
  />
);

export const TextArea = (props: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    {...props}
    className={`min-h-28 w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2 text-base text-[var(--ink)] outline-none transition hover:border-[var(--line-strong)] hover:bg-[var(--panel-muted)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[rgba(140,106,83,0.35)] ${props.className ?? ""}`.trim()}
  />
);
