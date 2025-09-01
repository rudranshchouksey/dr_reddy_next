import RenderSections from "@/components/pages/component-registry/ComponentRegistry";
import { data } from "@/components/mock-data/investors-new"

export default async function Page() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <RenderSections sections={data.sections as any[]} />;
}