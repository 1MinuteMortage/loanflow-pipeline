// Fannie Mae documentation and qualification requirements for variable income
// (Selling Guide B3-3.1-1, B3-3.1-3, and B3-3.1-5).

export const VARIABLE_INCOME_DOCUMENTS = [
  {
    label: "Pay Stubs – Most Recent 30 Days (YTD)",
    detail:
      "Pay stubs covering the most recent 30 days and a full month of earnings, including year-to-date base income, bonus, and overtime totals. If paid monthly, the most recent pay stub.",
  },
  {
    label: "W-2s – Most Recent 2 Years",
    detail:
      "W-2 forms for the most recent two calendar years, used to confirm the trend of variable earnings against the pay stubs.",
  },
  {
    label: "VOE – Verbal/Written or The Work Number (2 Years)",
    detail:
      "Verification of employment covering the most recent two years: employer, dates of employment, pay structure, guaranteed hours, and the likelihood of continued employment.",
  },
  {
    label: "Tax Returns – 2 Years (if applicable)",
    detail:
      "Personal returns with all schedules only when unreimbursed employee business expenses, self-employment, or other income on the returns affects the qualifying amount.",
  },
  {
    label: "Overtime / Bonus / Commission Documentation (2 Years)",
    detail:
      "Pay stubs or W-2s documenting two years of overtime, bonus, or commission earnings. This income is counted only when the employer confirms it is likely to continue.",
  },
  {
    label: "Employment Gap / Under 2 Years Letter",
    detail:
      "Written explanation for any gap in employment over the last two years, or for less than two years with the current employer along with proof of training or schooling in the same line of work.",
  },
  {
    label: "Signed 1003 & 4506-C",
    detail:
      "Current loan application and tax transcript authorization so the underwriter can validate the income figures used.",
  },
];

export const VARIABLE_QUALIFYING_INFORMATION = [
  "Year-to-date base income, bonuses, and overtime from the current pay stub, plus the full prior year figures from the final pay stub or W-2.",
  "Two-year employment history with the same employer, or documented continuity in the same line of work.",
  "Average hours worked over the documented period. Variable hours are averaged; declining hours use the most recent lower level.",
  "Year-to-date earnings compared with the same period last year to confirm income is stable and not declining.",
  "Overtime, bonus, and commission averaged over two years and counted only when the employer confirms continuance.",
  "Whether any income is non-taxable (for example, a portion of disability), since gross-up is limited to 25 percent.",
  "Any unreimbursed employee business expenses that must be deducted from qualifying income.",
];