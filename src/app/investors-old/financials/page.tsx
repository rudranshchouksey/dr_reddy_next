import RenderSections from "@/components/pages/component-registry/ComponentRegistry";
import { data } from "@/components/mock-data/finances"

export default async function Page() {
  // console.log(data)
  const sections = data.sections as unknown;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <RenderSections sections={sections as any[]} />;
}