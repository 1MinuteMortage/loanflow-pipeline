import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import VariableIncomeRequirementsDialog from "@/components/loans/VariableIncomeRequirementsDialog";
import VariableYearInputs from "@/components/loans/VariableYearInputs";

const selectClass =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring";

const CURRENT_YEAR = new Date().getFullYear();

const num = (v) => (v === "" || v == null ? 0 : Number(v) || 0);

const isBlank = (v) => v === "" || v == null;

function variableTotal(source) {
  const cur = source.variableCurrent || {};
  const prior = source.variablePrior || {};
  return (
    num(cur.income) +
    num(cur.bonus) +
    num(cur.overtime) +
    num(prior.income) +
    num(prior.bonus) +
    num(prior.overtime)
  );
}

function yearSubtotal(year) {
  return num(year?.income) + num(year?.bonus) + num(year?.overtime);
}

function hasVariableFigures(source) {
  const cur = source.variableCurrent || {};
  const prior = source.variablePrior || {};
  return [cur.income, cur.bonus, cur.overtime, prior.income, prior.bonus, prior.overtime].some(
    (v) => !isBlank(v)
  );
}

/** Returns { annualIncome, calculatedIncome, variableTotalAmount } for a source object. */
export function calculateSourceIncome(source) {
  const { incomeType, amountRecent, amountPrior } = source;
  let annualIncome = null;
  let total = null;

  if (incomeType === "variable") {
    if (hasVariableFigures(source)) {
      total = variableTotal(source);
      annualIncome = total / 2;
    }
  } else if (incomeType && !isBlank(amountRecent) && !isBlank(amountPrior)) {
    annualIncome =
      incomeType === "w2"
        ? (Number(amountRecent) + Number(amountPrior)) / 2
        : Math.min(Number(amountRecent), Number(amountPrior));
  }

  const monthlyBase = incomeType === "variable" ? total : annualIncome;
  const calculatedIncome =
    monthlyBase != null
      ? Math.round((incomeType === "variable" ? monthlyBase / 24 : monthlyBase / 12) * 100) / 100
      : null;

  return { annualIncome, calculatedIncome, variableTotalAmount: total };
}

export function validateSource(source, yearRecent, yearPrior) {
  if (!source.incomeType) return "Select an income type.";
  if (source.incomeType === "variable") {
    const cur = source.variableCurrent || {};
    const prior = source.variablePrior || {};
    if (isBlank(cur.income)) return `Enter the ${cur.year ?? yearRecent} year-to-date income.`;
    if (isBlank(prior.income)) return `Enter the ${prior.year ?? yearPrior} year-end income.`;
  } else if (isBlank(source.amountRecent) || isBlank(source.amountPrior)) {
    return `Enter ${yearRecent} and ${yearPrior} income amounts to calculate.`;
  }
  return "";
}

export const EMPTY_SOURCE = {
  incomeType: "",
  amountRecent: "",
  amountPrior: "",
  variableCurrent: { year: CURRENT_YEAR - 1, income: "", bonus: "", overtime: "" },
  variablePrior: { year: CURRENT_YEAR - 2, income: "", bonus: "", overtime: "" },
};

export default function IncomeSourceFields({
  source,
  onChange,
  yearRecent,
  yearPrior,
  title,
  checklistLabels,
  onAddChecklistItems,
}) {
  const { incomeType, amountRecent, amountPrior, variableCurrent, variablePrior } = source;
  const { annualIncome, calculatedIncome, variableTotalAmount } = calculateSourceIncome(source);

  const update = (patch) => {
    const next = { ...source, ...patch };
    onChange({ ...next, ...calculateSourceIncome(next) });
  };

  const money = (n) =>
    Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="space-y-3">
      {title && (
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</p>
      )}
      <div className="space-y-1.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Income Type</Label>
        <select value={incomeType} onChange={(e) => update({ incomeType: e.target.value })} className={selectClass}>
          <option value="">Select...</option>
          <option value="w2">W-2</option>
          <option value="1099">1099 / Self-Employed</option>
          <option value="variable">Variable Income</option>
        </select>
      </div>

      {incomeType === "variable" && (
        <div className="space-y-3">
          <VariableYearInputs
            heading={`${variableCurrent.year} Year to Date`}
            hint="Year-to-date figures from the most recent pay stub."
            value={variableCurrent}
            onChange={(v) => update({ variableCurrent: v })}
          />
          <VariableYearInputs
            heading={`${variablePrior.year} Year End`}
            hint="Full-year figures from the final pay stub or W-2."
            value={variablePrior}
            onChange={(v) => update({ variablePrior: v })}
          />
          {onAddChecklistItems && (
            <VariableIncomeRequirementsDialog
              existingLabels={checklistLabels || []}
              onAdd={onAddChecklistItems}
            />
          )}
        </div>
      )}

      {incomeType && incomeType !== "variable" && (
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {yearRecent} {incomeType === "w2" ? "W-2 Income" : "AGI"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input
                type="number"
                value={amountRecent}
                onChange={(e) => update({ amountRecent: e.target.value })}
                placeholder="Enter text"
                className="pl-7"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              {yearPrior} {incomeType === "w2" ? "W-2 Income" : "AGI"}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
              <Input
                type="number"
                value={amountPrior}
                onChange={(e) => update({ amountPrior: e.target.value })}
                placeholder="Enter text"
                className="pl-7"
              />
            </div>
          </div>
        </div>
      )}

      {calculatedIncome !== null && (
        <div className="rounded-md border border-border bg-muted/40 p-3 text-sm space-y-1">
          {incomeType === "variable" ? (
            <>
              <p className="text-muted-foreground">
                {variableCurrent.year} Year to Date total: ${money(yearSubtotal(variableCurrent))}
              </p>
              <p className="text-muted-foreground">
                {variablePrior.year} Year End total: ${money(yearSubtotal(variablePrior))}
              </p>
              <p className="text-muted-foreground">
                Total of all figures: ${money(variableTotalAmount)}
              </p>
              <p className="text-muted-foreground">
                Monthly Qualifying Income = ${money(variableTotalAmount)} ÷ 24
              </p>
            </>
          ) : (
            <>
              {incomeType === "w2" ? (
                <p className="text-muted-foreground">
                  Average Annual Income = (${Number(amountRecent).toLocaleString()} + $
                  {Number(amountPrior).toLocaleString()}) ÷ 2 = ${money(annualIncome)}
                </p>
              ) : (
                <p className="text-muted-foreground">
                  Conservative Annual Income = lower of ${Number(amountRecent).toLocaleString()} or $
                  {Number(amountPrior).toLocaleString()}
                </p>
              )}
              <p className="text-muted-foreground">
                Monthly Qualifying Income = ${money(annualIncome)} ÷ 12
              </p>
            </>
          )}
          <p className="font-semibold">Monthly Qualifying Income: ${money(calculatedIncome)}/mo</p>
        </div>
      )}
    </div>
  );
}