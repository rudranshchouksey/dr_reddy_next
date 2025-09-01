"use client";
import ContentHub from "../home-page/ContentHub";

export type ArticleItem = {
  title: string;
  resources: {
    fields: {
      eyebrow: string,
      image: string,
      title: string,
      cta: {
        url: string;
        title: string;
      }[];
    }
  }[];
  cta: {
    url: string;
    title: string;
  }[];
};

export default function ArticlesList({ title, resources, cta }: ArticleItem) {

  const transformedResources = resources.map((res) => ({
    type: "resource_cards" as const,
    fields: {
      eyebrow: res.fields.eyebrow,
      image: res.fields.image,
      title: res.fields.title,
      description: "",
      cta: res.fields?.cta
    }
  }));

  return (<>
    <main>
      <ContentHub
        title={title}
        usePageTitleOnMobile={true}
        pageTitle={title}
        cta={cta}
        resources={transformedResources}
      />
    </main>
  </>);
};
