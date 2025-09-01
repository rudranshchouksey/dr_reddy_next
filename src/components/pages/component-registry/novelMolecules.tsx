import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import HeroBanner from "../how-we-work/HeroBanner";
import { HeroBannerProps } from "../how-we-work/HeroBanner";
import StaticContent, {StaticContentProps} from "../how-we-work/research-development/StaticContent"; 
import LearnMore, {LearnMoreProps} from "../what-we-do/pharma/LearnMore"; 

export type NovelMoleculeRegistry =
{ fields: HeroBannerProps & { identifier: "hero_banner_novel_molecule" } }
| { fields: StaticContentProps & {identifier: "paragraphs_novel_molecule"} }
| { fields: LearnMoreProps & {identifier: "learn_more_novel_molecule"} }
| { fields: FooterCardProps & { identifier: "footer_card_novel_molecule" } };

export const NovelMoleculeComponentMap = {
  hero_banner_novel_molecule: HeroBanner,
  paragraphs_novel_molecule: StaticContent,
  learn_more_novel_molecule: LearnMore,
  footer_card_novel_molecule: FooterCard,
} as const;
