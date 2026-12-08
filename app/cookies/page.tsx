import { PolicyPage } from "@/components/policy-page";
import { cookieSections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Cookie Policy", "Cookie and tracker inventory for the current Zest AI website implementation.", "/cookies");
export default function CookiesPage() { return <PolicyPage title="Cookie policy" description="What this build loads today, how optional security tooling is handled and when consent controls will be needed." sections={cookieSections} />; }
