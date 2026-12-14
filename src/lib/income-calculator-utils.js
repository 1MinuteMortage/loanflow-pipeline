import { fullName } from "@/lib/loan-utils";

// Builds the professional, underwriter-ready explanation text for a Loan Officer income calculation
export function buildExplanationText(loan, calc) {
  const fmt = (n) => Number(n || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const incomeTypeLabel = (t) =>
    t === "variable" ? "Variable Income" : t === "w2" ? "W-2" : "1099 / Self-Employed";

  const lines = [
    "Income Calculation Summary",
    `Borrower: ${fullName(loan)}`,
  ];
  if (loan.loan_number) lines.push(`Loan Number: ${loan.loan_number}`);
  lines.push(`Income Type: ${incomeTypeLabel(calc.income_type)}`);

  function pushSource(prefix, source) {
    const label = incomeTypeLabel(source.income_type);

    if (source.income_type === "variable") {
      const cur = source.variable_current || {};
      const prior = source.variable_prior || {};
      const total = ["income", "bonus", "overtime"].reduce(
        (sum, key) => sum + Number(cur[key] || 0) + Number(prior[key] || 0),
        0
      );
      lines.push(
        `${prefix} ${cur.year} Year to Date — Income: $${fmt(cur.income)} | Bonuses: $${fmt(cur.bonus)} | Overtime: $${fmt(cur.overtime)}`
      );
      lines.push(
        `${prefix} ${prior.year} Year End — Income: $${fmt(prior.income)} | Bonuses: $${fmt(prior.bonus)} | Overtime: $${fmt(prior.overtime)}`
      );
      lines.push("");
      lines.push(`${prefix} Total of All Figures: $${fmt(total)}`);
      lines.push(
        `${prefix} Monthly Qualifying Income: $${fmt(total)} ÷ 24 = $${fmt(source.monthly_income)} per month`
      );
      return;
    }

    lines.push(`${prefix} Income Years Reviewed: ${source.year_recent} and ${source.year_prior}`);
    lines.push(`${prefix} ${source.year_recent} ${label === "W-2" ? "W-2 Income" : "AGI"}: $${Number(source.year_recent_amount || 0).toLocaleString()}`);
    lines.push(`${prefix} ${source.year_prior} ${label === "W-2" ? "W-2 Income" : "AGI"}: $${Number(source.year_prior_amount || 0).toLocaleString()}`);
    lines.push("");
    if (source.income_type === "w2") {
      const averageAnnual = (Number(source.year_recent_amount || 0) + Number(source.year_prior_amount || 0)) / 2;
      lines.push(
        `${prefix} Average Annual Income: ($${fmt(source.year_recent_amount)} (${source.year_recent}) + $${fmt(source.year_prior_amount)} (${source.year_prior})) ÷ 2 = $${fmt(averageAnnual)} annually`
      );
      lines.push(`${prefix} Monthly Qualifying Income: $${fmt(averageAnnual)} ÷ 12 = $${fmt(source.monthly_income)} per month`);
    } else {
      lines.push(`${prefix} Qualifying Income: The lower of $${fmt(source.year_recent_amount)} (${source.year_recent}) or $${fmt(source.year_prior_amount)} (${source.year_prior}) annually`);
      lines.push(`${prefix} Monthly Qualifying Income: $${fmt(source.monthly_income)} per month`);
    }
  }

  pushSource("Primary —", {
    income_type: calc.income_type,
    variable_current: calc.variable_current,
    variable_prior: calc.variable_prior,
    year_recent: calc.year_recent,
    year_recent_amount: calc.year_recent_amount,
    year_prior: calc.year_prior,
    year_prior_amount: calc.year_prior_amount,
    monthly_income: calc.has_secondary_income
      ? calc.calculated_income - (calc.secondary_calculated_income || 0)
      : calc.calculated_income,
  });

  if (calc.has_secondary_income) {
    lines.push("");
    pushSource("Additional —", {
      income_type: calc.secondary_income_type,
      variable_current: calc.secondary_variable_current,
      variable_prior: calc.secondary_variable_prior,
      year_recent: calc.secondary_year_recent,
      year_recent_amount: calc.secondary_year_recent_amount,
      year_prior: calc.secondary_year_prior,
      year_prior_amount: calc.secondary_year_prior_amount,
      monthly_income: calc.secondary_calculated_income,
    });
    lines.push("");
    lines.push(`Total Monthly Qualifying Income: $${fmt(calc.calculated_income)} per month (Primary + Additional)`);
    lines.push(`Total Annual Income: $${fmt(calc.annual_income)} annually`);
  }

  lines.push("");
  lines.push(
    `The preliminary qualifying income was calculated from the two most recent applicable income figures entered into the loan processing system, consistent with standard underwriting practice: W-2 income is averaged over the two years, self-employed (1099) income uses the lower of the two years, and variable income adds the current year-to-date and prior year income, bonuses, and overtime together and divides that total by 24 to arrive at the qualifying monthly income. The resulting figure was used as the preliminary qualifying income for the Loan Officer's pre-approval analysis. Final income eligibility and qualifying income remain subject to review and approval by the lender/underwriter in accordance with applicable underwriting guidelines and documentation requirements.`
  );
  lines.push("");
  lines.push(`Calculation Completed By: ${calc.loan_officer_name || "N/A"}`);
  lines.push(`Date Completed: ${calc.completed_date}`);
  lines.push("");
  lines.push(
    "This is a preliminary Loan Officer calculation and remains subject to lender/underwriter review and applicable underwriting guidelines."
  );

  return lines.join("\n");
}

// Exports the explanation as a professionally formatted PDF
export async function exportExplanationPdf(loan, explanationText) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  const marginX = 15;
  let y = 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Loan Officer Income Calculation — Underwriter Explanation", marginX, y);
  y += 10;

  doc.setDrawColor(200);
  doc.line(marginX, y, 195, y);
  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  const lines = doc.splitTextToSize(explanationText, 180);
  lines.forEach((line) => {
    if (y > 280) {
      doc.addPage();
      y = 20;
    }
    doc.text(line, marginX, y);
    y += 5.5;
  });

  const safeName = fullName(loan).replace(/\s+/g, "_");
  doc.save(`Income_Explanation_${safeName}.pdf`);
}