import { FreightServiceDetail } from "@/components/freight-service-detail";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Freight Rate & Contract Validation", "Validate freight rates, lanes and surcharges against approved carrier contracts.", "/solutions/rate-validation");

export default function RateValidationPage() {
  return <FreightServiceDetail title="Rate and contract validation"
    description="Check billed freight charges against approved rate cards and contract terms, with evidence for every discrepancy."
    steps={[
      ["Collect terms", "Identify approved contracts, rate cards, effective dates and lane definitions."],
      ["Extract charges", "Capture billed lanes, weight or distance, fuel adjustments and accessorial fees."],
      ["Apply rules", "Compare each charge with the applicable rate and agreed conditions."],
      ["Review differences", "Investigate mismatches and document the source and reason for review."],
    ]}
    outputs={["Line-level rate validation register", "Evidence of rate and surcharge differences", "Reviewed exceptions with next actions"]} />;
}
