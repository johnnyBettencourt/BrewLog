import { useEffect, useRef } from "react";

export const useAutosaveDraft = <T>(key: string, value: T, enabled = true) => {
  const initialRender = useRef(true);

  useEffect(() => {
    if (!enabled) return;
    if (initialRender.current) {
      initialRender.current = false;
      return;
    }

    const serialized = JSON.stringify({ value, savedAt: new Date().toISOString() });
    localStorage.setItem(key, serialized);
  }, [key, value, enabled]);
};

export const readDraft = <T,>(key: string): T | undefined => {
  const raw = localStorage.getItem(key);
  if (!raw) return undefined;
  try {
    const parsed = JSON.parse(raw) as { value?: T };
    return parsed.value;
  } catch {
    return undefined;
  }
};

export const clearDraft = (key: string) => {
  localStorage.removeItem(key);
};
