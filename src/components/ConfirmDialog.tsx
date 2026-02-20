interface ConfirmDialogProps {
  message: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ConfirmDialog = ({ message, onCancel, onConfirm }: ConfirmDialogProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-xl border border-[var(--line)] bg-[var(--panel)] p-4 shadow-lg">
        <p className="text-sm text-[var(--muted)]">{message}</p>
        <div className="mt-4 flex justify-end gap-2">
          <button className="rounded-lg border border-[var(--line)] bg-[var(--panel-muted)] px-4 py-2 text-[var(--ink)]" onClick={onCancel}>
            Cancel
          </button>
          <button className="rounded-lg bg-red-800 px-4 py-2 text-white" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
