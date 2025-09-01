import HeroBanner from "../how-we-work/HeroBanner";
import { HeroBannerProps } from "../how-we-work/HeroBanner";
import GlobalResearchBanner from "../how-we-work/GlobalResearchBanner";
import { GlobalResearchBannerProps } from "../how-we-work/GlobalResearchBanner";
import StaticContent, {StaticContentProps} from "../how-we-work/research-development/StaticContent"; 
import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";

export type ManufacturingRegistry =
| { fields: HeroBannerProps & { identifier: "hero_banner_research_and_development" } }
| { fields: GlobalResearchBannerProps & { identifier: "stats_paragraph_research_and_development" } }
| { fields: StaticContentProps & {identifier: "paragraphs_research_and_development"} }
| { fields: FooterCardProps & { identifier: "footer_card_research_and_development" } };

export const ManufacturingComponentMap = {
    hero_banner_research_and_development: HeroBanner,
    stats_paragraph_research_and_development: GlobalResearchBanner,
    paragraphs_research_and_development: StaticContent,
    footer_card_research_and_development: FooterCard,
} as const;
