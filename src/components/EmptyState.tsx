interface EmptyStateProps {
  title: string;
  message: string;
}

export const EmptyState = ({ title, message }: EmptyStateProps) => (
  <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
    <h3 className="text-base font-semibold text-slate-800">{title}</h3>
    <p className="mt-2 text-sm text-slate-600">{message}</p>
  </div>
);
