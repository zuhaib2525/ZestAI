import { PolicyPage } from "@/components/policy-page";
import { securitySections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Security & Responsible Disclosure", "Security practices, current application controls and the information required to establish a monitored vulnerability reporting channel.", "/security");
export default function SecurityPage() { return <PolicyPage title="Security and responsible disclosure" description="Security belongs in the design, the operation and the way vulnerabilities are handled." sections={securitySections} />; }
