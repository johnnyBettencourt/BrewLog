import type { ButtonHTMLAttributes } from "react";

export const Button = ({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...props}
    className={`min-h-12 rounded-xl bg-[var(--brand)] px-4 py-2 text-sm font-semibold tracking-wide text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--brand-strong)] active:translate-y-0 disabled:opacity-60 ${className}`.trim()}
  />
);

export const SecondaryButton = ({ className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button
    {...props}
    className={`min-h-12 rounded-xl border border-[var(--line)] bg-[var(--panel)] px-4 py-2 text-sm font-semibold text-[var(--ink)] transition duration-200 hover:-translate-y-0.5 hover:bg-[var(--panel-muted)] active:translate-y-0 ${className}`.trim()}
  />
);
