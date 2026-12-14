import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const moneyField = (value, onChange) => (
  <div className="relative">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
    <Input
      type="number"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Enter text"
      className="pl-7"
    />
  </div>
);

export default function VariableYearInputs({ heading, hint, value, onChange }) {
  const set = (patch) => onChange({ ...value, ...patch });

  return (
    <div className="rounded-md border border-border p-3 space-y-2">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-foreground">{heading}</p>
        {hint && <p className="text-[11px] text-muted-foreground mt-0.5">{hint}</p>}
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Income</Label>
          {moneyField(value.income, (v) => set({ income: v }))}
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Bonuses</Label>
          {moneyField(value.bonus, (v) => set({ bonus: v }))}
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Overtime</Label>
          {moneyField(value.overtime, (v) => set({ overtime: v }))}
        </div>
      </div>
    </div>
  );
}