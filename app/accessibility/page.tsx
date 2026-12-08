import { PolicyPage } from "@/components/policy-page";
import { accessibilitySections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Accessibility Statement", "Accessibility objectives, design measures and reporting route for the Zest AI website.", "/accessibility");
export default function AccessibilityPage() { return <PolicyPage title="Accessibility statement" description="Our accessibility objective and the next steps to check the experience with people and assistive technology." sections={accessibilitySections} />; }
