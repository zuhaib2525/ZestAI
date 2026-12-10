export type InvoiceRecord = {
  id: string;
  supplier: string;
  invoiceNumber: string;
  amountCents: number;
  dueDate: string;
};

export type PaymentRecord = {
  id: string;
  supplier: string;
  reference: string;
  amountCents: number;
  paidDate: string;
};

export type ReconciliationStatus = "matched" | "discrepancy" | "missing" | "duplicate" | "review";

export type ReconciliationItem = {
  invoice: InvoiceRecord;
  status: ReconciliationStatus;
  payment?: PaymentRecord;
  reason: string;
};

export const sampleInvoices: InvoiceRecord[] = [
  { id: "DOC-001", supplier: "Northstar Foods (synthetic)", invoiceNumber: "NF-7311", amountCents: 1_480_000, dueDate: "2026-09-04" },
  { id: "DOC-002", supplier: "Aster Logistics (synthetic)", invoiceNumber: "AS-0209", amountCents: 820_000, dueDate: "2026-09-09" },
  { id: "DOC-003", supplier: "Beacon Studio (synthetic)", invoiceNumber: "BS-0884", amountCents: 390_000, dueDate: "2026-09-12" },
  { id: "DOC-004", supplier: "Cedar Supply (synthetic)", invoiceNumber: "CS-0113", amountCents: 120_000, dueDate: "2026-09-15" },
  { id: "DOC-005", supplier: "Cedar Supply (synthetic)", invoiceNumber: "CS-0113", amountCents: 120_000, dueDate: "2026-09-15" },
  { id: "DOC-006", supplier: "Northstar Foods (synthetic)", invoiceNumber: "NF-7324", amountCents: 640_000, dueDate: "2026-09-16" },
  { id: "DOC-007", supplier: "Ember Works (synthetic)", invoiceNumber: "EW-0552", amountCents: 275_000, dueDate: "2026-09-18" },
  { id: "DOC-008", supplier: "Pinecone Media (synthetic)", invoiceNumber: "PM-0100", amountCents: 510_000, dueDate: "2026-09-20" },
];

export const samplePayments: PaymentRecord[] = [
  { id: "PAY-771", supplier: "Northstar Foods (synthetic)", reference: "NF-7311", amountCents: 1_480_000, paidDate: "2026-09-03" },
  { id: "PAY-772", supplier: "Aster Logistics (synthetic)", reference: "AS-0209", amountCents: 800_000, paidDate: "2026-09-08" },
  { id: "PAY-773", supplier: "Cedar Supply (synthetic)", reference: "CS-0113", amountCents: 120_000, paidDate: "2026-09-14" },
  { id: "PAY-774", supplier: "Northstar Foods (synthetic)", reference: "NF-7324", amountCents: 640_000, paidDate: "2026-09-16" },
  { id: "PAY-775", supplier: "Ember Works (synthetic)", reference: "", amountCents: 275_000, paidDate: "2026-09-17" },
  { id: "PAY-776", supplier: "Beacon Studio (synthetic)", reference: "", amountCents: 300_000, paidDate: "2026-09-11" },
];

const normalize = (value: string) => value.toLocaleLowerCase("en").replace(/[^a-z0-9]/g, "");

export function reconcile(invoices: InvoiceRecord[], payments: PaymentRecord[]): ReconciliationItem[] {
  const duplicateCounts = new Map<string, number>();
  for (const invoice of invoices) {
    const key = `${normalize(invoice.supplier)}:${normalize(invoice.invoiceNumber)}`;
    duplicateCounts.set(key, (duplicateCounts.get(key) ?? 0) + 1);
  }

  return invoices.map((invoice) => {
    const supplierKey = normalize(invoice.supplier);
    const referenceKey = normalize(invoice.invoiceNumber);
    const duplicateKey = `${supplierKey}:${referenceKey}`;
    if ((duplicateCounts.get(duplicateKey) ?? 0) > 1) {
      return { invoice, status: "duplicate", reason: `The same supplier and invoice reference appears ${(duplicateCounts.get(duplicateKey) ?? 0)} times in the document input.` };
    }

    const sameSupplier = payments.filter((payment) => normalize(payment.supplier) === supplierKey);
    const exactReference = sameSupplier.filter((payment) => normalize(payment.reference) === referenceKey && referenceKey.length > 0);
    if (exactReference.length > 1) {
      return { invoice, status: "review", reason: "More than one payment has the same supplier and invoice reference; a person should choose the correct record." };
    }
    if (exactReference.length === 1) {
      const payment = exactReference[0];
      const difference = invoice.amountCents - payment.amountCents;
      if (difference === 0) return { invoice, status: "matched", payment, reason: "Supplier, invoice reference, and amount match exactly." };
      const direction = difference > 0 ? "short" : "over";
      return { invoice, status: "discrepancy", payment, reason: `The payment is ${direction} by ${formatMoney(Math.abs(difference))}; supplier and invoice reference match.` };
    }

    const exactAmount = sameSupplier.filter((payment) => payment.amountCents === invoice.amountCents);
    if (exactAmount.length === 1) {
      return { invoice, status: "review", payment: exactAmount[0], reason: "One payment matches the supplier and exact amount, but its reference is blank. Confirm the source records before marking it matched." };
    }
    if (exactAmount.length > 1) {
      return { invoice, status: "review", reason: "Several payments match this supplier and amount. The sample rules do not select one automatically." };
    }
    if (sameSupplier.length > 0) {
      return { invoice, status: "review", reason: "Payments exist for this supplier, but none has a matching reference and amount. Review the source records." };
    }

    const referenceAnywhere = payments.filter((payment) => normalize(payment.reference) === referenceKey && referenceKey.length > 0);
    if (referenceAnywhere.length > 0) {
      return { invoice, status: "review", reason: "The invoice reference appears on a payment under a different supplier name. Confirm whether the records refer to the same party." };
    }
    return { invoice, status: "missing", reason: "No payment record for this supplier appears in the supplied sample." };
  });
}

export function summarize(items: ReconciliationItem[]) {
  return items.reduce((result, item) => {
    result[item.status] += 1;
    return result;
  }, { matched: 0, discrepancy: 0, missing: 0, duplicate: 0, review: 0 });
}

export function formatMoney(amountCents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amountCents / 100);
}
