import type { ButtonHTMLAttributes } from "react";

export const Button = ({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...props}
    className={`min-h-12 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-[var(--brand-strong)] disabled:opacity-60 ${className}`.trim()}
  />
);

export const SecondaryButton = ({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...props}
    className={`min-h-12 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--panel-muted)] ${className}`.trim()}
  />
);
