import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import HeroBanner from "../how-we-work/HeroBanner";
import { HeroBannerProps } from "../how-we-work/HeroBanner";
import StaticContent, {StaticContentProps} from "../how-we-work/research-development/StaticContent"; 
import LearnMore, {LearnMoreProps} from "../what-we-do/pharma/LearnMore"; 

export type ConsumerHealthRegistry =
{ fields: HeroBannerProps & { identifier: "hero_banner_consumer_health" } }
| { fields: StaticContentProps & {identifier: "paragraphs_consumer_health"} }
| { fields: LearnMoreProps & {identifier: "learn_more_consumer_health"} }
| { fields: FooterCardProps & { identifier: "footer_card_consumer_health" } };

export const ConsumerHealthRegistryComponentMap = {
  hero_banner_consumer_health: HeroBanner,
  paragraphs_consumer_health: StaticContent,
  learn_more_consumer_health: LearnMore,
  footer_card_consumer_health: FooterCard,
} as const;
