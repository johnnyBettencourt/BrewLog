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
      <h1 className="text-xl font-semibold text-slate-900">Export</h1>
      <p className="text-sm text-slate-600">Download your local data anytime.</p>
      <div className="space-y-2">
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
