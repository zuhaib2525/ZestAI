import { PolicyPage } from "@/components/policy-page";
import { careerPrivacySections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Recruitment Privacy Notice", "How careers application information is collected, used, restricted and retained.", "/careers/privacy");
export default function CareersPrivacyPage() { return <PolicyPage title="Recruitment privacy notice" description="Information for people who submit a general application or express interest in a future role." sections={careerPrivacySections} />; }
