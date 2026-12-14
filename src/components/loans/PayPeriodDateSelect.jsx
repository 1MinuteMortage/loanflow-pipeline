import React from "react";

const selectClass =
  "flex h-9 w-full rounded-md border border-input bg-transparent px-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const pad = (n) => String(n).padStart(2, "0");
const daysInMonth = (year, month) => new Date(year, month, 0).getDate();

/** Month / Day / Year dropdowns that read and write a "YYYY-MM-DD" date string. */
export default function PayPeriodDateSelect({ value, onChange }) {
  const now = new Date();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
  const year = match ? Number(match[1]) : null;
  const month = match ? Number(match[2]) : null;
  const day = match ? Number(match[3]) : null;

  const years = [];
  for (let y = now.getFullYear(); y >= now.getFullYear() - 10; y--) years.push(y);

  const emit = (nextMonth, nextDay, nextYear) => {
    const y = nextYear ?? now.getFullYear();
    const m = nextMonth ?? now.getMonth() + 1;
    const d = Math.min(nextDay ?? 1, daysInMonth(y, m));
    onChange(`${y}-${pad(m)}-${pad(d)}`);
  };

  const dayCount = daysInMonth(year ?? now.getFullYear(), month ?? now.getMonth() + 1);

  return (
    <div className="grid grid-cols-[1.3fr_1fr_1.2fr] gap-1.5">
      <select
        aria-label="Month"
        value={month ?? ""}
        onChange={(e) => emit(Number(e.target.value), day, year)}
        className={selectClass}
      >
        <option value="">Month</option>
        {MONTHS.map((label, i) => (
          <option key={label} value={i + 1}>
            {label}
          </option>
        ))}
      </select>

      <select
        aria-label="Day"
        value={day ?? ""}
        onChange={(e) => emit(month, Number(e.target.value), year)}
        className={selectClass}
      >
        <option value="">Day</option>
        {Array.from({ length: dayCount }, (_, i) => i + 1).map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>

      <select
        aria-label="Year"
        value={year ?? ""}
        onChange={(e) => emit(month, day, Number(e.target.value))}
        className={selectClass}
      >
        <option value="">Year</option>
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
}