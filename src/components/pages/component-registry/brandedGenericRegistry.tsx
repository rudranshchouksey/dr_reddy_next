import FooterCard, { FooterCardProps } from "@/components/common/cards/FooterCard";
import HeroBanner from "../how-we-work/HeroBanner";
import { HeroBannerProps } from "../how-we-work/HeroBanner";
import Countries, {CountriesProps} from '../what-we-do/generics/Countires'
import StaticContent, {StaticContentProps} from "../how-we-work/research-development/StaticContent"; 

export type BrandedGenericsRegistry =
{ fields: HeroBannerProps & { identifier: "hero_banner_branded_generics" } }
| { fields: CountriesProps & { identifier: "countries_flag_branded_generics" } }
| { fields: StaticContentProps & {identifier: "paragraphs_branded_generics"} }
| { fields: FooterCardProps & { identifier: "footer_card_branded_generics" } };

export const BrandedGenericsRegistryComponentMap = {
  hero_banner_branded_generics: HeroBanner,
  countries_flag_branded_generics: Countries,
  paragraphs_branded_generics: StaticContent,
  footer_card_branded_generics: FooterCard,
} as const;
