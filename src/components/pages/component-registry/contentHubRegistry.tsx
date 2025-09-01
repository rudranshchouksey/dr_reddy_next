import FeaturedContentBlock, { ContentData } from '../content-hub/FeaturedContentBlock'
import VideosAndPodcasts, { PodcastVideoItem } from '../content-hub/VideoAndPodcastList';
import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import ArticlesList, { ArticleItem } from '../content-hub/ArticlesList';
import { ArticlesAndCaseStudieHeroSection, ArticlesAndCaseStudieHeroSectionProps } from '../content-hub/articles-and-case-studies/page-wrapper';
import FutureOfMedicineSection, { FutureOfMedicineSectionProps } from '../who-we-are/FutureOfMedicineSection';
import ArticlesAndCaseStudiesTabs, { ArticlesAndCaseStudiesTabsProps } from '../content-hub/articles-and-case-studies/ArticlesAndCaseStudiesTabs';


export type ContentHubRegistry =
  { fields: ContentData & { identifier: "content_hub_banner_content_hub" } }
  | { fields: PodcastVideoItem & { identifier: "content_hub_cards_content_hub" } }
  | { fields: ArticleItem & { identifier: "content_hub_articles_cards_content_hub" } }
  | { fields: FooterCardProps & { identifier: "footer_card_content_hub" } }
  | { fields: ArticlesAndCaseStudieHeroSectionProps & { identifier: "hero_banner_articles_&_case_studies" } }
  | { fields: ArticlesAndCaseStudiesTabsProps & { identifier: "articles_and_blogs_tabs_articles_&_case_studies" } }
  | { fields: FutureOfMedicineSectionProps & { identifier: "miscellaneous_articles_&_case_studies" } }
  ;

export const ContentHubComponentMap = {
  content_hub_banner_content_hub: FeaturedContentBlock,
  content_hub_cards_content_hub: VideosAndPodcasts,
  content_hub_articles_cards_content_hub: ArticlesList,
  footer_card_content_hub: FooterCard,
  ['hero_banner_articles_&_case_studies']: ArticlesAndCaseStudieHeroSection,
  ['articles_and_blogs_tabs_articles_&_case_studies']: ArticlesAndCaseStudiesTabs,
  ['miscellaneous_articles_&_case_studies']: FutureOfMedicineSection,
} as const;
