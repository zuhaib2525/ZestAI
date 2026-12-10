export type OperationalMetric = {
  label: string;
  description: string;
  value?: string;
  period?: string;
  source?: string;
};

export const operationalMetrics: OperationalMetric[] = [
  { label: "Cost per completed task", description: "Delivery cost divided by customer-accepted work." },
  { label: "Turnaround time", description: "Time from approved input to verified output." },
  { label: "Accuracy", description: "Results compared with customer-verified ground truth." },
  { label: "Exception rate", description: "Share of work routed to a defined review path." },
  { label: "Human review minutes", description: "Reviewer time per task, including correction and escalation." },
  { label: "Customer acceptance", description: "Share of delivered work accepted without rework." },
  { label: "Retention", description: "Repeat use and renewal over time." },
  { label: "Gross margin", description: "Service revenue after delivery costs." },
  { label: "Revenue per employee", description: "Revenue relative to the people required to deliver it." },
];
