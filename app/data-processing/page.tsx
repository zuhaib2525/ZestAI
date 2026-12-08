import { PolicyPage } from "@/components/policy-page";
import { dataProcessingSections } from "@/lib/policies";
import { metadataFor } from "@/lib/site";
export const metadata = metadataFor("Data Processing Information", "Information about how this website processes submissions and how processing roles will be agreed for client engagements.", "/data-processing");
export default function DataProcessingPage() { return <PolicyPage title="Data processing information" description="A practical overview of the website architecture and the records required for any client data processing." sections={dataProcessingSections} />; }
