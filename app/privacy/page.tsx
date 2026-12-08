import { PolicyPage } from "@/components/policy-page";
import { privacySections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Privacy Notice", "Configurable privacy notice describing the current website’s enquiry and careers form processing.", "/privacy");
export default function PrivacyPage() { return <PolicyPage title="Privacy notice" description="How the website handles enquiry, recruitment and technical information, and what must be configured before launch." sections={privacySections} />; }
