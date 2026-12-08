import { PolicyPage } from "@/components/policy-page";
import { termsSections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Terms and Conditions", "Terms for using the Zest AI website and understanding when a separate services agreement applies.", "/terms");
export default function TermsPage() { return <PolicyPage title="Terms and conditions" description="How to use this website and what to expect when you enquire about Zest AI services." sections={termsSections} />; }
