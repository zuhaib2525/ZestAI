import { ButtonLink, Eyebrow } from "@/components/ui";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor(
  "Managed Receivables Operations",
  "ZestAI manages recurring accounts receivable follow-up, payment matching, exception investigation and aging reports for businesses.",
  "/solutions/receivables-operations",
);

export default function ReceivablesOperationsPage() {
  return <>
    <header className="content-hero"><div className="container content-hero-inner">
      <Eyebrow light>Finance operations · monthly service</Eyebrow><h1>Keep receivables moving.<br /><em>Keep your team informed.</em></h1>
      <p>ZestAI manages the recurring work around open invoices: monitoring payment status, investigating unapplied cash, preparing approved follow-ups and returning a current view of the queue.</p>
      <div className="content-hero-actions"><ButtonLink href="/contact" variant="lime">Discuss receivables operations</ButtonLink><ButtonLink href="/solutions/invoice-reconciliation" variant="outline">Invoice reconciliation</ButtonLink></div>
    </div></header>
    <section className="section"><div className="container service-detail-grid">
      <article><Eyebrow>What ZestAI handles</Eyebrow><h2>A consistent operating rhythm for open invoices.</h2><ul><li>Monitor invoice due dates and payment status</li><li>Match incoming cash to customer accounts</li><li>Investigate short-pays, unapplied cash and disputed items</li><li>Prepare reminder and follow-up actions for approval</li><li>Maintain an aging view and monthly activity report</li></ul></article>
      <aside className="service-detail-panel"><span>RETURNED EACH CYCLE</span><h3>Clear status. Clear next step.</h3><p>Your team receives an updated receivables queue with payment status, exception reason, approved follow-up action and owner.</p><small>Follow-up wording, frequency and approval rules are agreed with your business.</small></aside>
    </div></section>
    <section className="section adjacent-section"><div className="container split-cta"><div><Eyebrow>Recurring finance work</Eyebrow><h2>Bring us the receivables queue.</h2></div><div><p>Share your invoice volume, systems, customer communication rules and aging report requirements.</p><ButtonLink href="/contact" variant="dark">Talk with ZestAI</ButtonLink></div></div></section>
  </>;
}
