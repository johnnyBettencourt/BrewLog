import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

export const FieldLabel = ({ children }: { children: string }) => (
  <label className="mb-1 block text-sm font-medium text-slate-700">{children}</label>
);

export const TextInput = (props: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    {...props}
    className={`min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base ${props.className ?? ""}`.trim()}
  />
);

export const SelectInput = (props: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    {...props}
    className={`min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-base ${props.className ?? ""}`.trim()}
  />
);

export const TextArea = (props: TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea
    {...props}
    className={`min-h-24 w-full rounded-lg border border-slate-300 px-3 py-2 text-base ${props.className ?? ""}`.trim()}
  />
);
