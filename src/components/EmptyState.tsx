interface EmptyStateProps {
  title: string;
  message: string;
}

export const EmptyState = ({ title, message }: EmptyStateProps) => (
  <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[rgba(255,253,249,0.8)] p-6 text-center">
    <h3 className="text-base font-semibold text-[var(--ink)]">{title}</h3>
    <p className="mt-2 text-sm text-[var(--muted)]">{message}</p>
  </div>
);
