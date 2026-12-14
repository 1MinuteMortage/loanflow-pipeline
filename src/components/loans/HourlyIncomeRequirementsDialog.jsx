import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { FileText } from "lucide-react";
import { HOURLY_INCOME_DOCUMENTS, HOURLY_QUALIFYING_INFORMATION } from "@/lib/hourly-income-requirements";

export default function HourlyIncomeRequirementsDialog({ existingLabels = [], onAdd }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [added, setAdded] = useState(false);

  const labels = HOURLY_INCOME_DOCUMENTS.map((d) => d.label);

  function handleOpenChange(next) {
    setOpen(next);
    if (next) {
      setStatus("");
      setAdded(false);
    }
  }

  function handleAdd() {
    const count = onAdd ? onAdd(labels) : 0;
    setAdded(count > 0);
    setStatus(
      count
        ? `${count} document request${count === 1 ? "" : "s"} added to Pre UnderWrite Documents.`
        : "All of these requests are already on the Pre UnderWrite Documents checklist."
    );
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => handleOpenChange(true)}
        className="w-full justify-start gap-2 text-xs"
      >
        <FileText /> Hourly Income Requirements
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent className="sm:max-w-[620px] max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Hourly &amp; Variable Income Requirements</DialogTitle>
            <DialogDescription>
              What a Fannie Mae underwriter reviews before variable hourly income can be used to qualify the
              borrower.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-5 py-2">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Documents Required
              </p>
              <ul className="space-y-2.5">
                {HOURLY_INCOME_DOCUMENTS.map((doc) => (
                  <li key={doc.label} className="rounded-md border border-border p-2.5">
                    <p className="text-sm font-medium text-foreground">{doc.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{doc.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Information Needed to Qualify
              </p>
              <ul className="space-y-1.5 list-disc pl-4">
                {HOURLY_QUALIFYING_INFORMATION.map((item) => (
                  <li key={item} className="text-xs text-muted-foreground leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {status && <p className="text-xs font-medium text-primary">{status}</p>}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => handleOpenChange(false)}>
              Close
            </Button>
            <Button type="button" onClick={handleAdd} disabled={!onAdd || added}>
              Add to Pre UnderWrite Documents
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}