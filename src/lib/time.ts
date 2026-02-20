import { addDays, formatDistanceToNowStrict } from "date-fns";
import type { MaintenanceStatus } from "../types/domain";

export const nowIso = () => new Date().toISOString();

export const datetimeLocalValue = (iso: string) => {
  const date = new Date(iso);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export const localToIso = (value: string) => new Date(value).toISOString();

export const computeNextDueAt = (lastCompletedAt: string | undefined, intervalDays: number) => {
  const base = lastCompletedAt ? new Date(lastCompletedAt) : new Date();
  return addDays(base, intervalDays).toISOString();
};

export const maintenanceStatus = (nextDueAt?: string): MaintenanceStatus => {
  if (!nextDueAt) return "ok";
  const due = new Date(nextDueAt).getTime();
  const now = Date.now();
  const diffDays = (due - now) / (1000 * 60 * 60 * 24);

  if (diffDays < 0) return "overdue";
  if (diffDays <= 2) return "due_soon";
  return "ok";
};

export const distanceFromNow = (iso?: string) => {
  if (!iso) return "";
  return formatDistanceToNowStrict(new Date(iso), { addSuffix: true });
};
