import RenderSections from "@/components/pages/component-registry/ComponentRegistry";
import { data } from "@/components/mock-data/Governance"

export default async function Page() {
  // console.log(data)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <RenderSections sections={data.sections as any[]} />;
}