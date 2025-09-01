// import HeroBanner from "../how-we-work/HeroBanner";
// import { HeroBannerProps } from "../how-we-work/HeroBanner";
// import Countries, {CountriesProps} from '../what-we-do/generics/Countires'
// import StaticContent, {StaticContentProps} from "../how-we-work/research-development/StaticContent"; 
import GenericsHeroSection, { GenericsHeroSectionProps } from "../how-we-work/HeroSection";
import GenericsTabSection, { GenericsTabSectionProps } from "../how-we-work/TabsSection";
import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";

// export type GenericsRegistry =
// { fields: HeroBannerProps & { identifier: "hero_banner_generics" } }
// | { fields: CountriesProps & { identifier: "countries_flag_generics" } }
// | { fields: StaticContentProps & {identifier: "paragraphs_generics"} }
// | { fields: FooterCardProps & { identifier: "footer_card_generics" } };

// export const GenericsRegistryComponentMap = {
//   hero_banner_generics: HeroBanner,
//   countries_flag_generics: Countries,
//   paragraphs_generics: StaticContent,
//   footer_card_generics: FooterCard,
// } as const;


export type GenericsRegistry =
{ fields: GenericsHeroSectionProps & { identifier: "hero_banner_generics" } }
| { fields: GenericsTabSectionProps & { identifier: "generics_tabs_generics" } }
| { fields: FooterCardProps & { identifier: "footer_card_generics" } };

export const GenericsRegistryComponentMap = {
  hero_banner_generics: GenericsHeroSection,
  generics_tabs_generics: GenericsTabSection,
  footer_card_generics: FooterCard,
} as const;
