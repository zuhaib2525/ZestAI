"use client";

import { useMemo, useState } from "react";
import { formatMoney, reconcile, sampleInvoices, samplePayments, summarize, type ReconciliationItem, type ReconciliationStatus } from "@/lib/reconciliation";

type Filter = "all" | "attention" | "matched";

const statusLabel: Record<ReconciliationStatus, string> = {
  matched: "Matched",
  discrepancy: "Amount difference",
  missing: "No payment found",
  duplicate: "Possible duplicate",
  review: "Needs review",
};

function downloadCsv(items: ReconciliationItem[]) {
  const escapeCell = (value: string) => `"${value.replaceAll('"', '""')}"`;
  const rows = [
    ["Synthetic invoice ID", "Supplier", "Invoice reference", "Invoice amount", "Result", "Payment record", "Rule explanation"],
    ...items.map(({ invoice, status, payment, reason }) => [invoice.id, invoice.supplier, invoice.invoiceNumber, formatMoney(invoice.amountCents), statusLabel[status], payment?.id ?? "", reason]),
  ];
  const csv = rows.map((row) => row.map((cell) => escapeCell(String(cell))).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "zestai-synthetic-reconciliation.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function ReconciliationDemo() {
  const [items, setItems] = useState(() => reconcile(sampleInvoices, samplePayments));
  const [filter, setFilter] = useState<Filter>("all");
  const counts = useMemo(() => summarize(items), [items]);
  const visibleItems = items.filter((item) => filter === "all" || (filter === "matched" ? item.status === "matched" : item.status !== "matched"));

  return (
    <section className="demo-panel" aria-labelledby="demo-panel-title">
      <header className="demo-panel-header">
        <div>
          <span className="demo-prototype-tag">Working prototype · Synthetic data</span>
          <h2 id="demo-panel-title">Invoice reconciliation, step by step.</h2>
          <p>Fixed sample invoices and payment records are compared with explicit rules. No AI model, live system, customer data, or network service is used here.</p>
        </div>
        <button className="button button-lime" type="button" onClick={() => setItems(reconcile(sampleInvoices, samplePayments))}>Run sample again <span aria-hidden="true">↻</span></button>
      </header>

      <div className="demo-sample-note" role="note">
        <span className="demo-note-mark" aria-hidden="true">i</span>
        <p><strong>Example dataset only.</strong> All names, references, dates and USD amounts below are synthetic. Counts describe this fixed sample and are not ZestAI operating results.</p>
      </div>

      <div className="demo-counts" aria-label="Results for this synthetic sample">
        <div><span>Invoices in sample</span><strong>{items.length}</strong></div>
        <div><span>Matched by sample rules</span><strong>{counts.matched}</strong></div>
        <div><span>Sent to an exception path</span><strong>{counts.discrepancy + counts.missing + counts.duplicate + counts.review}</strong></div>
      </div>

      <div className="demo-queue-heading">
        <div><span className="demo-kicker">Reconciliation output</span><h3>Invoice review queue</h3></div>
        <button className="demo-download" type="button" onClick={() => downloadCsv(visibleItems)}>Download CSV <span aria-hidden="true">↓</span></button>
      </div>

      <div className="demo-filters" role="group" aria-label="Filter invoice results">
        {([
          ["all", `All invoices (${items.length})`],
          ["attention", `Needs attention (${items.length - counts.matched})`],
          ["matched", `Matched (${counts.matched})`],
        ] as const).map(([value, label]) => (
          <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
        ))}
      </div>

      <div className="demo-items" aria-live="polite">
        {visibleItems.map(({ invoice, status, payment, reason }) => (
          <article className="demo-item" data-status={status} key={invoice.id}>
            <div className="demo-item-main">
              <div className="demo-item-title"><span className={`demo-status demo-status-${status}`}>{statusLabel[status]}</span><span className="demo-invoice-ref">{invoice.invoiceNumber}</span></div>
              <div className="demo-invoice-details"><strong>{invoice.supplier}</strong><span>{invoice.id} · due {invoice.dueDate}</span></div>
              <strong className="demo-invoice-amount">{formatMoney(invoice.amountCents)}</strong>
            </div>
            <div className="demo-item-reason">
              <span>Why the rule returned this result</span>
              <p>{reason}</p>
              {payment ? <small>Candidate payment: {payment.id} · {formatMoney(payment.amountCents)} · {payment.paidDate}</small> : status === "duplicate" ? <small>Related document: {invoice.id === "DOC-004" ? "DOC-005" : "DOC-004"}</small> : null}
            </div>
          </article>
        ))}
      </div>

      <details className="demo-payment-records">
        <summary>View {samplePayments.length} synthetic payment records</summary>
        <div className="demo-payment-list">
          {samplePayments.map((payment) => (
            <div className="demo-payment-row" key={payment.id}>
              <span>{payment.id}</span><strong>{payment.supplier}</strong><span>{payment.reference || "No reference supplied"}</span><b>{formatMoney(payment.amountCents)}</b><time dateTime={payment.paidDate}>{payment.paidDate}</time>
            </div>
          ))}
        </div>
      </details>

      <div className="demo-rule-note">
        <strong>Rules used in this sample</strong>
        <ul>
          <li>Normalize supplier and invoice reference before comparing.</li>
          <li>Flag repeated supplier and invoice-reference pairs as possible duplicates.</li>
          <li>Match exact references only within the same supplier; flag amount differences.</li>
          <li>Use supplier and exact amount only when there is one candidate; send ambiguity to review.</li>
          <li>If no payment appears for a supplier or reference, show the missing record clearly.</li>
        </ul>
        <p>These rules are illustrative. A real pilot would define matching tolerances, source permissions and approval steps with the finance owner.</p>
      </div>
    </section>
  );
}
