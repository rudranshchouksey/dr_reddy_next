import RenderSections from "@/components/pages/component-registry/ComponentRegistry";
import { PageParams } from "@/lib/types";
import { fetchPageData } from "@/lib/hooks/fetchers";

export default async function Page({ params }: PageParams) {
  const { slug } = await params;
  const pageData = await fetchPageData(slug);

  return (
    <>
      <RenderSections sections={pageData.sections} />
    </>
  );
}
