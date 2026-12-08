import { PolicyPage } from "@/components/policy-page";
import { termsSections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Terms and Conditions", "Draft terms for using the Zest AI website, requiring verified operator and legal review before publication.", "/terms");
export default function TermsPage() { return <PolicyPage title="Terms and conditions" description="A clear starting point for website use; the final operator, jurisdiction and contractual terms require legal review." sections={termsSections} />; }
