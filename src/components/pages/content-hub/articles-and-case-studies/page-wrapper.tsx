'use client'
import TopBanner from "@/components/common/TopBanner";

export type ArticlesAndCaseStudieHeroSectionProps = {
  headline?: string;
  title?: string;
  sub_headline?: string;
  subtitle?: string;
};
export const ArticlesAndCaseStudieHeroSection: React.FC<ArticlesAndCaseStudieHeroSectionProps> = ({ title, headline, sub_headline, subtitle }) => {
  return (<>
    <TopBanner
      tag={title as string}
      title={headline as string}
      description={sub_headline as string}
      breadcrumb={subtitle as string}
      isContainer={true}
    />
  </>);
};