import type { OperationalMetric } from "@/lib/operational-metrics";

export function MetricGrid({ metrics, className = "" }: { metrics: OperationalMetric[]; className?: string }) {
  return (
    <div className={"metric-definition-grid " + className} role="list" aria-label="Measures to collect during a pilot">
      {metrics.map((metric) => (
        <article role="listitem" key={metric.label}>
          {metric.value ? <span className="metric-value">{metric.value}{metric.period ? " · " + metric.period : ""}</span> : <span className="metric-pending">Measure in a pilot</span>}
          <strong>{metric.label}</strong>
          <p>{metric.description}</p>
          {metric.source ? <small>Source: {metric.source}</small> : null}
        </article>
      ))}
    </div>
  );
}
