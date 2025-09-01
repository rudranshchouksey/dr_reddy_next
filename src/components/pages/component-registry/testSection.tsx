import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import HeroBanner from "../how-we-work/HeroBanner";
import { HeroBannerProps } from "../how-we-work/HeroBanner";
import StaticContent, {StaticContentProps} from "../how-we-work/research-development/StaticContent"; 
import LearnMore, {LearnMoreProps} from "../what-we-do/pharma/LearnMore"; 

export type TestSectionRegistry =
{ fields: HeroBannerProps & { identifier: "hero_banner_test_section" } }
| { fields: StaticContentProps & {identifier: "paragraphs_test_section"} }
| { fields: LearnMoreProps & {identifier: "learn_more_test_section"} }
| { fields: FooterCardProps & { identifier: "footer_card_test_section" } };

export const TestSectionRegistryComponentMap = {
  hero_banner_test_section: HeroBanner,
  paragraphs_test_section: StaticContent,
  learn_more_test_section: LearnMore,
  footer_card_test_section: FooterCard,
} as const;
