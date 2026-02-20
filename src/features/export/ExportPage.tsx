import { exportAllData } from "../../dal";
import { SecondaryButton } from "../../components/ui/Button";
import { brewsToCsv, triggerDownload } from "../../lib/csv";

export const ExportPage = () => {
  const exportJson = async () => {
    const payload = await exportAllData();
    triggerDownload("brewlog-export.json", JSON.stringify(payload, null, 2), "application/json");
  };

  const exportCsv = async () => {
    const payload = await exportAllData();
    const csv = brewsToCsv(payload.brews);
    triggerDownload("brewlog-brews.csv", csv, "text/csv;charset=utf-8");
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight text-[var(--ink)]">Export</h1>
      <p className="text-sm text-[var(--muted)]">Download your local data anytime.</p>
      <div className="space-y-2 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-3 shadow-sm">
        <SecondaryButton className="w-full" onClick={() => void exportJson()}>
          Export JSON
        </SecondaryButton>
        <SecondaryButton className="w-full" onClick={() => void exportCsv()}>
          Export CSV
        </SecondaryButton>
      </div>
    </section>
  );
};
