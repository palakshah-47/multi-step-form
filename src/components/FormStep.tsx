import type { FormStepProps } from "../types";

export const FormStep = ({ stepId, data, fields, onUpdate }: FormStepProps) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
    {fields.map((f) => (
      <input
        key={f.key}
        type={f.type ?? "text"}
        inputMode={f.inputMode}
        autoComplete={f.autoComplete}
        placeholder={f.placeholder}
        value={data[f.key] ?? ""}
        onChange={(e) => onUpdate(stepId, { [f.key]: e.target.value })}
      />
    ))}
  </div>
);

