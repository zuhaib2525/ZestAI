import { PolicyPage } from "@/components/policy-page";
import { privacySections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Privacy Notice", "Configurable privacy notice describing the current website’s enquiry and careers form processing.", "/privacy");
export default function PrivacyPage() { return <PolicyPage title="Privacy notice" description="How Zest AI handles information submitted through the website and how to contact us about it." sections={privacySections} />; }
